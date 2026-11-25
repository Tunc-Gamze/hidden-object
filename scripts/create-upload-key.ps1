# Saklı Köşe upload key: bir kez çalıştırılır. Şifreleri siz girersiniz; hiçbir şifre repoya yazılmaz.
# Çalıştırma (PowerShell):  powershell -ExecutionPolicy Bypass -File scripts\create-upload-key.ps1
$ErrorActionPreference = 'Stop'
$dir = Join-Path $env:USERPROFILE '.android-keys\sakli-kose'
$jks = Join-Path $dir 'sakli-kose-upload.jks'
$props = Join-Path $dir 'key.properties'
$keytool = 'C:\Program Files\Android\Android Studio\jbr\bin\keytool.exe'

if (Test-Path $jks) { Write-Host "Anahtar zaten var: $jks. Üzerine yazılmadı." -ForegroundColor Yellow; exit 1 }
New-Item -ItemType Directory -Force $dir | Out-Null

Write-Host 'keytool şimdi keystore şifresini (iki kez) ve sertifika bilgilerini soracak.' -ForegroundColor Cyan
Write-Host 'Ad-soyad sorusuna "TunHub" yazabilirsiniz; diğer alanlar boş geçilebilir.' -ForegroundColor Cyan
& $keytool -genkeypair -v -keystore $jks -alias upload -keyalg RSA -keysize 2048 -validity 10000
if ($LASTEXITCODE -ne 0) { throw 'keytool başarısız oldu, key.properties yazılmadı.' }

$secure = Read-Host 'Az önce belirlediğiniz keystore şifresini key.properties için bir kez daha girin' -AsSecureString
$plain = [Runtime.InteropServices.Marshal]::PtrToStringBSTR([Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure))
# keytool (PKCS12) anahtar şifresini keystore şifresiyle aynı yapar.
@(
  "storeFile=$($jks -replace '\\','/')"
  "storePassword=$plain"
  'keyAlias=upload'
  "keyPassword=$plain"
) | Set-Content -Encoding ascii $props
$plain = $null

Write-Host "Hazır: $jks" -ForegroundColor Green
Write-Host "       $props" -ForegroundColor Green
Write-Host 'Şimdi bu iki dosyayı ve şifreyi en az iki ayrı yere yedekleyin (ör. şifreli USB + parola yöneticisi).' -ForegroundColor Yellow
