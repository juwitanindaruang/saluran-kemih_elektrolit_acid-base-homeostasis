-- ServerScriptService/HospitalGame.server.lua
-- Server-authoritative quiz, progres, role, dan leaderboard.
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local DataStoreService = game:GetService("DataStoreService")
local ProximityPromptService = game:GetService("ProximityPromptService")
local CaseData = require(ReplicatedStorage:WaitForChild("Modules"):WaitForChild("CaseData"))
local remotes = ReplicatedStorage:WaitForChild("HospitalRemotes")
local pointsStore = DataStoreService:GetDataStore("ATLM_Hospital_Player_v1")
local orderedStore = DataStoreService:GetOrderedDataStore("ATLM_Hospital_Leaderboard_v1")
local active = {}
local lastAction = {}

local function message(player, text)
    remotes.GameMessage:FireClient(player, text)
end
local function rateAllowed(player)
    local now = os.clock()
    if lastAction[player] and now - lastAction[player] < 0.15 then return false end
    lastAction[player] = now
    return true
end
local function getStats(player)
    local stats = player:FindFirstChild("leaderstats")
    if not stats then return nil end
    return stats
end
local function savePlayer(player)
    local stats = getStats(player)
    if not stats then return end
    local points = stats.Points.Value
    local payload = {points=points, cases=stats.Cases.Value, correct=stats.Correct.Value, answered=stats.Answered.Value}
    pcall(function() pointsStore:SetAsync(tostring(player.UserId), payload) end)
    pcall(function() orderedStore:SetAsync(tostring(player.UserId), points) end)
end

Players.PlayerAdded:Connect(function(player)
    task.spawn(function()
        local ok, data = pcall(function() return pointsStore:GetAsync(tostring(player.UserId)) end)
        if ok and data and player.Parent then
            local stats = getStats(player)
            if stats then
                stats.Points.Value = tonumber(data.points) or 0
                stats.Cases.Value = tonumber(data.cases) or 0
                stats.Correct.Value = tonumber(data.correct) or 0
                stats.Answered.Value = tonumber(data.answered) or 0
            end
        end
    end)
end)
Players.PlayerRemoving:Connect(function(player)
    savePlayer(player)
    active[player] = nil
    lastAction[player] = nil
end)

game:BindToClose(function()
    for _, player in ipairs(Players:GetPlayers()) do savePlayer(player) end
end)

local function safeCaseForClient(case)
    local questions = {}
    for i, q in ipairs(case.questions) do
        questions[i] = {question=q.question, options=q.options}
    end
    return {id=case.id, module=case.module, title=case.title, scenario=case.scenario, specimen=case.specimen, objective=case.objective, tasks=case.tasks, questions=questions}
end

ProximityPromptService.PromptTriggered:Connect(function(prompt, player)
    local department = prompt:GetAttribute("DepartmentName")
    local role = prompt:GetAttribute("RoleName")
    if department then
        local summaries = {}
        for _, case in ipairs(CaseData.cases) do
            if case.module == department then
                table.insert(summaries, {id=case.id, title=case.title, specimen=case.specimen})
            end
        end
        remotes.OpenDepartment:FireClient(player, department, summaries)
    elseif role then
        player:SetAttribute("Role", role)
        message(player, "Peran aktif: "..role..". Berkoordinasilah dengan tenaga kesehatan lain melalui chat Roblox.")
    else
        message(player, "Selamat datang. Pilih terminal departemen untuk memulai simulasi.")
    end
end)

remotes.StartCase.OnServerEvent:Connect(function(player, caseId)
    if not rateAllowed(player) then return end
    local case = CaseData.cases[tonumber(caseId) or -1]
    if not case then return end
    active[player] = {caseId=case.id, answered={}, started=os.clock(), pointsEarned=0, correct=0}
    remotes.StartCase:FireClient(player, safeCaseForClient(case))
end)

remotes.SubmitAnswer.OnServerEvent:Connect(function(player, caseId, questionIndex, selectedIndex)
    if not rateAllowed(player) then return end
    local session = active[player]
    if not session or session.caseId ~= tonumber(caseId) then return end
    local case = CaseData.cases[session.caseId]
    local qi = tonumber(questionIndex)
    local si = tonumber(selectedIndex)
    if not qi or not si or not case.questions[qi] or si < 1 or si > #case.questions[qi].options then return end
    if session.answered[qi] then return end

    local q = case.questions[qi]
    local isCorrect = (si == q.correctAnswer)
    local earned = 0
    if isCorrect then
        local elapsed = os.clock() - session.started
        local speedBonus = math.max(0, math.floor(25 - elapsed / 12))
        earned = 100 + speedBonus
        session.correct += 1
        session.pointsEarned += earned
    end
    session.answered[qi] = true
    local stats = getStats(player)
    if stats then
        stats.Answered.Value += 1
        if isCorrect then stats.Correct.Value += 1 end
    end
    remotes.SubmitAnswer:FireClient(player, {
        questionIndex=qi, correct=isCorrect, earned=earned,
        correctText=q.options[q.correctAnswer], explanation=q.explanation,
        answeredCount=#(function() local t={} for k in pairs(session.answered) do table.insert(t,k) end return t end)(),
        totalQuestions=#case.questions
    })
end)

remotes.CompleteCase.OnServerEvent:Connect(function(player, caseId)
    if not rateAllowed(player) then return end
    local session = active[player]
    if not session or session.caseId ~= tonumber(caseId) then return end
    local case = CaseData.cases[session.caseId]
    for i=1,#case.questions do if not session.answered[i] then return end end
    local completionBonus = 50
    local earned = session.pointsEarned + completionBonus
    local stats = getStats(player)
    if stats then
        stats.Points.Value += earned
        stats.Cases.Value += 1
    end
    active[player] = nil
    savePlayer(player)
    remotes.CompleteCase:FireClient(player, {earned=earned, correct=session.correct, total=#case.questions, caseTitle=case.title})
end)

remotes.RequestLeaderboard.OnServerEvent:Connect(function(player)
    local rows = {}
    local ok, pages = pcall(function() return orderedStore:GetSortedAsync(false, 10) end)
    if ok and pages then
        for rank, entry in ipairs(pages:GetCurrentPage()) do
            local userId = tonumber(entry.key)
            local name = "Mahasiswa"
            pcall(function() name = Players:GetNameFromUserIdAsync(userId) end)
            table.insert(rows, {rank=rank, name=name, points=entry.value})
        end
    end
    remotes.RequestLeaderboard:FireClient(player, rows)
end)
