param(
    [string]$SourceDirectory = (Join-Path $HOME 'Downloads'),
    [string[]]$Slugs
)

$ErrorActionPreference = 'Stop'
$destination = Join-Path $PSScriptRoot '../public/models/mascaras'
New-Item -ItemType Directory -Path $destination -Force | Out-Null

$sources = [ordered]@{
    'mascara-negra' = 'black mask 3d model.glb'
    'samurai'       = 'samurai mask 3d model.glb'
    'casco-sci-fi'  = 'sci-fi helmet 3d model.glb'
    'calavera'      = 'skull mask 3d model_Clone1.glb'
    'halloween'     = 'Mascara Halloween.glb'
    'oni'           = 'Mascara ONI.glb'
    'guerrera'      = 'warrior mask 3d model.glb'
    'calavera-plateada' = 'f0f05be5-8358-47f6-a4a4-e9303610e6ae.glb'
    'tactica'       = 'tactical mask 3d model.glb'
    'camuflaje'     = 'camouflage mask 3d model.glb'
    'espectro'      = 'Mascara artista 1.glb'
    'obsidiana'     = 'Mascara 2.glb'
    'insignia'      = 'Mascara artista 3.glb'
    'master-chief-halo' = 'master chief helmet 3d model.glb'
    'subzero-mortal-kombat' = 'MAscara SubZero.glb'
}

if (!$Slugs) { $Slugs = $sources.Keys }
foreach ($slug in $Slugs) {
    if (!$sources.Contains($slug)) { throw "Unknown mask: $slug" }
    $inputPath = Join-Path $SourceDirectory $sources[$slug]
    $outputPath = Join-Path $destination "$slug.glb"
    $ratio = if ($slug -in @('calavera-plateada', 'espectro')) { '0.03' } else { '0.075' }
    & npx.cmd --yes '@gltf-transform/cli@4.5.0' optimize $inputPath $outputPath `
        --simplify-ratio $ratio --simplify-error 0.003 --compress draco `
        --texture-size 1536 --texture-compress webp
    if ($LASTEXITCODE -ne 0) { throw "Could not prepare $slug" }
}
