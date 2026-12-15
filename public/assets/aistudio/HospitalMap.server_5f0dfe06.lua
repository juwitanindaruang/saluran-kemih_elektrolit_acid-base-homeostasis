-- ServerScriptService/HospitalMap.server.lua
-- Membuat rumah sakit edukasi sederhana dengan terminal departemen dan pos profesi.
-- Ganti/tingkatkan model Part menjadi aset 3D buatan sendiri di Roblox Studio.
local Workspace = game:GetService("Workspace")
local ProximityPromptService = game:GetService("ProximityPromptService")

local old = Workspace:FindFirstChild("HospitalLabWorld")
if old then old:Destroy() end
local world = Instance.new("Folder")
world.Name = "HospitalLabWorld"
world.Parent = Workspace

local function part(name, size, position, color, parent)
    local p = Instance.new("Part")
    p.Name = name
    p.Size = size
    p.Position = position
    p.Anchored = true
    p.Material = Enum.Material.SmoothPlastic
    p.Color = color
    p.TopSurface = Enum.SurfaceType.Smooth
    p.BottomSurface = Enum.SurfaceType.Smooth
    p.Parent = parent or world
    return p
end

part("HospitalFloor", Vector3.new(190, 2, 150), Vector3.new(0, -1, 0), Color3.fromRGB(230,235,242))
part("BackWall", Vector3.new(190, 22, 2), Vector3.new(0, 10, -75), Color3.fromRGB(220,230,240))
part("FrontWallLeft", Vector3.new(65, 22, 2), Vector3.new(-62, 10, 75), Color3.fromRGB(220,230,240))
part("FrontWallRight", Vector3.new(65, 22, 2), Vector3.new(62, 10, 75), Color3.fromRGB(220,230,240))
part("LeftWall", Vector3.new(2, 22, 150), Vector3.new(-95, 10, 0), Color3.fromRGB(220,230,240))
part("RightWall", Vector3.new(2, 22, 150), Vector3.new(95, 10, 0), Color3.fromRGB(220,230,240))

local title = part("WelcomeDesk", Vector3.new(28, 5, 8), Vector3.new(0, 2, 48), Color3.fromRGB(25,105,160))
local welcome = Instance.new("ProximityPrompt")
welcome.ActionText = "Pelajari orientasi"
welcome.ObjectText = "Meja Informasi Rumah Sakit"
welcome.HoldDuration = 0.3
welcome.Parent = title

local departments = {
    {name="Pra-Analitik", pos=Vector3.new(-65,2,35), color=Color3.fromRGB(54,140,190)},
    {name="Hematologi", pos=Vector3.new(-25,2,35), color=Color3.fromRGB(180,65,75)},
    {name="Kimia Klinik", pos=Vector3.new(25,2,35), color=Color3.fromRGB(45,150,110)},
    {name="Urinalisis", pos=Vector3.new(65,2,35), color=Color3.fromRGB(190,150,45)},
    {name="Cairan Tubuh", pos=Vector3.new(-65,2,-5), color=Color3.fromRGB(90,110,190)},
    {name="Mikrobiologi", pos=Vector3.new(-25,2,-5), color=Color3.fromRGB(130,90,160)},
    {name="Imunologi", pos=Vector3.new(25,2,-5), color=Color3.fromRGB(50,150,150)},
    {name="Bank Darah", pos=Vector3.new(65,2,-5), color=Color3.fromRGB(170,55,65)},
    {name="Molekuler", pos=Vector3.new(-25,2,-45), color=Color3.fromRGB(70,120,180)},
    {name="Quality Control", pos=Vector3.new(25,2,-45), color=Color3.fromRGB(100,135,90)},
    {name="Keselamatan Pasien", pos=Vector3.new(0,2,-45), color=Color3.fromRGB(190,105,45)},
}

for _, d in ipairs(departments) do
    local station = part("Terminal_"..d.name, Vector3.new(16,5,10), d.pos, d.color)
    local prompt = Instance.new("ProximityPrompt")
    prompt.ActionText = "Buka simulasi"
    prompt.ObjectText = d.name
    prompt.HoldDuration = 0.25
    prompt.MaxActivationDistance = 12
    prompt.RequiresLineOfSight = false
    prompt:SetAttribute("DepartmentName", d.name)
    prompt.Parent = station
end

local roles = {
    {name="Mahasiswa ATLM", pos=Vector3.new(-45,2,60), color=Color3.fromRGB(30,120,190)},
    {name="Dokter", pos=Vector3.new(-22,2,60), color=Color3.fromRGB(70,160,110)},
    {name="Perawat", pos=Vector3.new(0,2,60), color=Color3.fromRGB(200,100,130)},
    {name="Apoteker", pos=Vector3.new(22,2,60), color=Color3.fromRGB(140,100,180)},
    {name="Radiografer", pos=Vector3.new(45,2,60), color=Color3.fromRGB(190,145,60)},
}
for _, role in ipairs(roles) do
    local stand = part("Role_"..role.name, Vector3.new(9,4,8), role.pos, role.color)
    local prompt = Instance.new("ProximityPrompt")
    prompt.ActionText = "Pilih profesi"
    prompt.ObjectText = role.name
    prompt.HoldDuration = 0.25
    prompt:SetAttribute("RoleName", role.name)
    prompt.Parent = stand
end

-- Papan petunjuk
local board = part("InstructionBoard", Vector3.new(36,12,1), Vector3.new(0,8,-67), Color3.fromRGB(30,55,75))
local surface = Instance.new("SurfaceGui")
surface.Face = Enum.NormalId.Front
surface.Parent = board
local label = Instance.new("TextLabel")
label.Size = UDim2.fromScale(1,1)
label.BackgroundTransparency = 1
label.TextColor3 = Color3.new(1,1,1)
label.TextScaled = true
label.Font = Enum.Font.GothamBold
label.Text = "HOSPITAL LAB SIMULATOR\nDekati terminal departemen untuk memilih kasus.\nGunakan chat Roblox untuk koordinasi tim."
label.Parent = surface
