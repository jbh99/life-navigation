# 라이프 내비게이션 사진 인증 - Claude API 키 넣기
# 키를 Netlify(사이트 lifenavigation) 환경 변수 ANTHROPIC_API_KEY 에 비밀값으로 저장한다. 키는 화면, 기록, 파일 어디에도 남지 않는다.
# 저장한 뒤에는 다시 배포해야 사이트(사진 인증)에 반영된다. 키를 새로 받았을 때도 이 창을 다시 쓰면 된다.
# 상태 파일에는 결과만 남긴다 (키 값 없음).
#
#   powershell -ExecutionPolicy Bypass -File tools\set_claude_key.ps1 [-StatusFile 상태파일.json]
param([string]$StatusFile = "")

$root = Split-Path -Parent $PSScriptRoot
Set-Location -Path $root
$siteId = "9eea575c-48cb-4320-a5dc-562aeaa7f706"  # lifenavigation
$envName = "ANTHROPIC_API_KEY"
$model = "claude-opus-5-5"
$keyPage = "https://platform.claude.com/settings/keys"
$utf8 = [System.Text.UTF8Encoding]::new($false)

function Write-Status([hashtable]$s) {
    if (-not $StatusFile) { return }
    $s.at = (Get-Date).ToString("s")
    [System.IO.File]::WriteAllText($StatusFile, ($s | ConvertTo-Json -Compress), $utf8)
}
function Clean([string]$k) { return "$k".Trim().Trim('"').Trim("'").Trim() }

# 이 키로 사진 인증 모델을 읽을 수 있는지 본다 (돈이 들지 않는 호출). 이 PC 에서는 지역 제한으로 403 이 날 수 있다.
function Test-ClaudeKey([string]$value) {
    try {
        [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
        Invoke-RestMethod -Uri "https://api.anthropic.com/v1/models/$model" -TimeoutSec 25 `
            -Headers @{ "x-api-key" = $value; "anthropic-version" = "2023-06-01" } | Out-Null
        return "ok"
    } catch {
        $code = 0
        try { $code = [int]$_.Exception.Response.StatusCode } catch {}
        if ($code) { return "http:$code" }
        return "net"
    }
}

function Save-SiteSecret([string]$value) {
    netlify env:set $envName $value --secret --force --context production deploy-preview branch-deploy --site $siteId 2>&1 | Out-Null
    return ($LASTEXITCODE -eq 0)
}

$status = @{ ok = $false; check = "skip"; saved = $false }

Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing
[System.Windows.Forms.Application]::EnableVisualStyles()

$form = New-Object System.Windows.Forms.Form
$form.Text = "라이프 내비게이션 사진 인증 - Claude API 키 넣기"
$form.Size = New-Object System.Drawing.Size(600, 290)
$form.StartPosition = "CenterScreen"
$form.TopMost = $true
$form.FormBorderStyle = "FixedDialog"
$form.MaximizeBox = $false
$form.Font = New-Object System.Drawing.Font("Malgun Gothic", 10)

$intro = New-Object System.Windows.Forms.Label
$intro.Text = "Claude API 키를 붙여넣고 [저장]을 누르세요. 키는 화면에 보이지 않고 Netlify(lifenavigation)에 비밀값으로만 저장됩니다."
$intro.Location = New-Object System.Drawing.Point(20, 14)
$intro.Size = New-Object System.Drawing.Size(550, 44)
$form.Controls.Add($intro)

$lblKey = New-Object System.Windows.Forms.Label
$lblKey.Text = "API 키"
$lblKey.Location = New-Object System.Drawing.Point(20, 72)
$lblKey.Size = New-Object System.Drawing.Size(60, 24)
$form.Controls.Add($lblKey)

$boxKey = New-Object System.Windows.Forms.TextBox
$boxKey.UseSystemPasswordChar = $true
$boxKey.Location = New-Object System.Drawing.Point(85, 69)
$boxKey.Size = New-Object System.Drawing.Size(385, 28)
$form.Controls.Add($boxKey)

$paste = New-Object System.Windows.Forms.Button
$paste.Text = "붙여넣기"
$paste.Location = New-Object System.Drawing.Point(480, 67)
$paste.Size = New-Object System.Drawing.Size(90, 30)
$paste.Add_Click({ try { $boxKey.Text = Clean ([System.Windows.Forms.Clipboard]::GetText()) } catch {} })
$form.Controls.Add($paste)

$link = New-Object System.Windows.Forms.LinkLabel
$link.Text = "키 만들기 (Claude Console)"
$link.Location = New-Object System.Drawing.Point(85, 102)
$link.Size = New-Object System.Drawing.Size(250, 24)
$link.Add_LinkClicked({ Start-Process $keyPage })
$form.Controls.Add($link)

$msg = New-Object System.Windows.Forms.Label
$msg.Location = New-Object System.Drawing.Point(20, 134)
$msg.Size = New-Object System.Drawing.Size(550, 64)
$msg.ForeColor = "DimGray"
$form.Controls.Add($msg)

$save = New-Object System.Windows.Forms.Button
$save.Text = "저장"
$save.Location = New-Object System.Drawing.Point(370, 204)
$save.Size = New-Object System.Drawing.Size(100, 34)
$form.Controls.Add($save)
$form.AcceptButton = $save

$close = New-Object System.Windows.Forms.Button
$close.Text = "닫기"
$close.Location = New-Object System.Drawing.Point(480, 204)
$close.Size = New-Object System.Drawing.Size(90, 34)
$close.Add_Click({ $form.Close() })
$form.Controls.Add($close)

$save.Add_Click({
    $key = Clean $boxKey.Text
    $err = ""
    if (-not $key) { $err = "키를 넣어 주세요." }
    elseif ($key -match '^sk-ant-(admin|oat)') { $err = "이 키는 관리용·로그인용이라 쓸 수 없어요. Console 의 API Keys 에서 만든 키(sk-ant-api…)를 넣어 주세요." }
    elseif ($key -notmatch '^sk-ant-[A-Za-z0-9_\-]{20,}$') { $err = "Claude 키 모양이 아니에요. sk-ant- 로 시작하는 한 줄을 넣어 주세요." }
    if ($err) {
        $msg.ForeColor = "Firebrick"; $msg.Text = $err
        return
    }
    $save.Enabled = $false
    $msg.ForeColor = "DimGray"; $msg.Text = "확인하고 저장하는 중... (30초쯤)"
    $form.Refresh()
    try {
        $t = Test-ClaudeKey $key
        $status.check = $t
        if ($t -eq "http:401") {
            $msg.ForeColor = "DarkOrange"
            $msg.Text = "Anthropic 이 이 키를 거절해 저장하지 않았어요. 키를 다시 복사해 넣어 주세요."
        } elseif (Save-SiteSecret $key) {
            $status.saved = $true
            $status.ok = $true
            $boxKey.Text = ""
            $msg.ForeColor = "ForestGreen"
            if ($t -eq "ok") { $msg.Text = "확인하고 저장했어요. 창을 닫으면 Claude 가 사진 인증을 시험합니다." }
            else { $msg.Text = "저장했어요. (이 PC 에서는 키를 확인하지 못함: $t — 배포한 사이트에서 확인합니다) 창을 닫아도 됩니다." }
            $close.Text = "완료 (닫기)"
            $close.Focus()
        } else {
            $status.netlify = "fail"
            $msg.ForeColor = "Firebrick"
            $msg.Text = "Netlify 에 저장하지 못했어요. (Netlify 로그인이 풀렸을 수 있어요) 다시 눌러 주세요."
        }
    } catch {
        $status.error = $_.Exception.GetType().Name
        $msg.ForeColor = "Firebrick"; $msg.Text = "오류가 났어요. 다시 눌러 주세요."
    }
    $save.Enabled = $true
    $key = ""
    Write-Status $status
})

$form.Add_Shown({
    $form.Activate()
    $boxKey.Focus()
    $form.Refresh()
})
[void]$form.ShowDialog()
if (-not $status.ok -and -not $status.error) { $status.cancelled = $true }
Write-Status $status
