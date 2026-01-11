Param(
  [Parameter(Mandatory=$true)][string]$Name
)
node "$PSScriptRoot/add-feature.mjs" $Name
