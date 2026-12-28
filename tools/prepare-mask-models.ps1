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
    'scorpion'      = '5c64240c-1d48-4547-b4c5-0c13cc0bb244.glb'
    'hockey-viernes-13' = '737d93c9-ef02-411b-973c-6edccb478293.glb'
    'ghost-call-of-duty-estilizada' = '875f8df0-0136-4be4-b8f3-067260c9fbae.glb'
    'oni-militar'   = 'sci-fi mask 3d model (2).glb'
    'casco-guerrero-calavera' = 'skull warrior helmet 3d model.glb'
    'mecatron' = 'robotic helmet 3d model.glb'
    'corso' = 'Mascara Corso.glb'
    'army-of-two' = 'Mascara Army Of Two.glb'
    'fenrir' = 'Mascara Fenrir.glb'
    'ghost-blanca' = 'Mascara Ghost Blanca .glb'
}

if (!$Slugs) { $Slugs = $sources.Keys }
foreach ($slug in $Slugs) {
    if (!$sources.Contains($slug)) { throw "Unknown mask: $slug" }
    $inputPath = Join-Path $SourceDirectory $sources[$slug]
    $outputPath = Join-Path $destination "$slug.glb"
    $ratio = if ($slug -in @('calavera-plateada', 'espectro', 'hockey-viernes-13', 'ghost-call-of-duty-estilizada', 'corso', 'fenrir')) { '0.03' } else { '0.075' }
    $tempModel = $null
    try {
        # These exports contain zero-length VEC3 tangents instead of VEC4.
        if ($slug -in @('scorpion', 'hockey-viernes-13', 'ghost-call-of-duty-estilizada', 'oni-militar', 'casco-guerrero-calavera', 'mecatron')) {
            $tempModel = Join-Path ([IO.Path]::GetTempPath()) "$slug-$([guid]::NewGuid()).glb"
            & npx.cmd --yes '@gltf-transform/cli@4.5.0' tangents $inputPath $tempModel --overwrite
            if ($LASTEXITCODE -ne 0) { throw "Could not rebuild tangents for $slug" }
            $inputPath = $tempModel
        }
        & npx.cmd --yes '@gltf-transform/cli@4.5.0' optimize $inputPath $outputPath `
            --simplify-ratio $ratio --simplify-error 0.003 --compress draco `
            --texture-size 1536 --texture-compress webp
        if ($LASTEXITCODE -ne 0) { throw "Could not prepare $slug" }
    } finally {
        if ($tempModel -and (Test-Path -LiteralPath $tempModel)) {
            Remove-Item -LiteralPath $tempModel
        }
    }
}
