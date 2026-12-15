-- ServerScriptService/Bootstrap.server.lua
-- Membuat RemoteEvents dan leaderstats dasar.
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Players = game:GetService("Players")

local remotes = ReplicatedStorage:FindFirstChild("HospitalRemotes") or Instance.new("Folder")
remotes.Name = "HospitalRemotes"
remotes.Parent = ReplicatedStorage

for _, name in ipairs({"OpenDepartment", "StartCase", "SubmitAnswer", "CompleteCase", "RequestLeaderboard", "GameMessage"}) do
    if not remotes:FindFirstChild(name) then
        local event = Instance.new("RemoteEvent")
        event.Name = name
        event.Parent = remotes
    end
end

Players.PlayerAdded:Connect(function(player)
    local leaderstats = Instance.new("Folder")
    leaderstats.Name = "leaderstats"
    leaderstats.Parent = player

    local points = Instance.new("IntValue")
    points.Name = "Points"
    points.Value = 0
    points.Parent = leaderstats

    local completed = Instance.new("IntValue")
    completed.Name = "Cases"
    completed.Value = 0
    completed.Parent = leaderstats

    local correct = Instance.new("IntValue")
    correct.Name = "Correct"
    correct.Value = 0
    correct.Parent = leaderstats

    local total = Instance.new("IntValue")
    total.Name = "Answered"
    total.Value = 0
    total.Parent = leaderstats

    player:SetAttribute("Role", "Mahasiswa ATLM")
end)
