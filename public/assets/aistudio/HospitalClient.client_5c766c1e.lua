-- StarterPlayer/StarterPlayerScripts/HospitalClient.client.lua
-- UI kuis responsif; kontrol gerak/lompat default Roblox tetap aktif pada Android.
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local TweenService = game:GetService("TweenService")
local player = Players.LocalPlayer
local remotes = ReplicatedStorage:WaitForChild("HospitalRemotes")
local CaseData = require(ReplicatedStorage:WaitForChild("Modules"):WaitForChild("CaseData"))
local currentCase, questionIndex, selectedIndex, waitingFeedback = nil, 1, nil, false

local gui = Instance.new("ScreenGui")
gui.Name = "HospitalLabUI"
gui.ResetOnSpawn = false
gui.IgnoreGuiInset = false
gui.Parent = player:WaitForChild("PlayerGui")

local function corner(obj, radius)
    local c=Instance.new("UICorner"); c.CornerRadius=UDim.new(0,radius or 12); c.Parent=obj
end
local function makeButton(parent, text, size, position, color)
    local b=Instance.new("TextButton")
    b.Size=size; b.Position=position; b.BackgroundColor3=color or Color3.fromRGB(35,115,170)
    b.TextColor3=Color3.new(1,1,1); b.Text= text; b.TextScaled=true
    b.Font=Enum.Font.GothamSemibold; b.AutoButtonColor=true; b.Parent=parent; corner(b,10)
    return b
end
local panel=Instance.new("Frame")
panel.Name="MainPanel"; panel.AnchorPoint=Vector2.new(0.5,0.5); panel.Position=UDim2.fromScale(0.5,0.5)
panel.Size=UDim2.fromScale(0.78,0.72); panel.BackgroundColor3=Color3.fromRGB(245,248,252)
panel.Visible=false; panel.Parent=gui; corner(panel,16)
local sizeConstraint=Instance.new("UISizeConstraint"); sizeConstraint.MaxSize=Vector2.new(720,620); sizeConstraint.MinSize=Vector2.new(300,300); sizeConstraint.Parent=panel
local header=Instance.new("TextLabel"); header.Size=UDim2.new(1,-24,0,42); header.Position=UDim2.fromOffset(12,8); header.BackgroundTransparency=1
header.Text="HOSPITAL LAB SIMULATOR"; header.TextColor3=Color3.fromRGB(25,65,95); header.Font=Enum.Font.GothamBold; header.TextScaled=true; header.Parent=panel
local body=Instance.new("Frame"); body.Position=UDim2.fromOffset(12,58); body.Size=UDim2.new(1,-24,1,-112); body.BackgroundTransparency=1; body.Parent=panel
local close=makeButton(panel,"Tutup",UDim2.fromOffset(90,36),UDim2.new(1,-102,1,-44),Color3.fromRGB(100,110,125))
local function clearBody()
    for _, child in ipairs(body:GetChildren()) do child:Destroy() end
end
local function label(parent,text,pos,size,fontSize,color)
    local l=Instance.new("TextLabel"); l.BackgroundTransparency=1; l.Position=pos; l.Size=size; l.Text=text; l.TextWrapped=true
    l.TextXAlignment=Enum.TextXAlignment.Left; l.TextYAlignment=Enum.TextYAlignment.Top; l.Font=Enum.Font.Gotham
    l.TextSize=fontSize or 16; l.TextColor3=color or Color3.fromRGB(35,45,55); l.Parent=parent; return l
end
local function showMessage(text)
    header.Text=text
    panel.Visible=true
    task.delay(3,function() if header.Parent then header.Text="HOSPITAL LAB SIMULATOR" end end)
end
close.MouseButton1Click:Connect(function() panel.Visible=false end)

local function showDepartment(moduleName, summaries)
    clearBody(); panel.Visible=true; header.Text="DEPARTEMEN: "..moduleName
    label(body,"Pilih satu kasus untuk memulai simulasi. Selesaikan seluruh pertanyaan untuk memperoleh poin.",UDim2.fromOffset(4,0),UDim2.new(1,-8,0,44),15)
    local scroll=Instance.new("ScrollingFrame"); scroll.Position=UDim2.fromOffset(0,50); scroll.Size=UDim2.new(1,0,1,-50); scroll.BackgroundTransparency=1; scroll.BorderSizePixel=0; scroll.ScrollBarThickness=6; scroll.CanvasSize=UDim2.new(); scroll.Parent=body
    local layout=Instance.new("UIListLayout"); layout.Padding=UDim.new(0,8); layout.Parent=scroll
    layout:GetPropertyChangedSignal("AbsoluteContentSize"):Connect(function() scroll.CanvasSize=UDim2.fromOffset(0,layout.AbsoluteContentSize.Y+8) end)
    for _, item in ipairs(summaries) do
        local b=makeButton(scroll,item.title.."\n"..item.specimen,UDim2.new(1,-12,0,58),UDim2.new(),Color3.fromRGB(40,125,175))
        b.MouseButton1Click:Connect(function() remotes.StartCase:FireServer(item.id) end)
    end
end

local function showQuestion()
    clearBody(); panel.Visible=true
    local q=currentCase.questions[questionIndex]
    header.Text=currentCase.title.."  |  Soal "..questionIndex.."/"..#currentCase.questions
    label(body,"KASUS\n"..currentCase.scenario.."\n\nSpesimen: "..currentCase.specimen.."\n\nTujuan: "..currentCase.objective,UDim2.fromOffset(4,0),UDim2.new(1,-8,0,112),14)
    label(body,q.question,UDim2.fromOffset(4,118),UDim2.new(1,-8,0,62),17,Color3.fromRGB(20,55,85))
    local feedback=label(body,"",UDim2.fromOffset(4,0),UDim2.new(1,-8,0,54),14,Color3.fromRGB(25,115,75))
    feedback.Position=UDim2.new(0,4,1,-58)
    local optionTop=UDim2.fromOffset(4,188)
    for i, option in ipairs(q.options) do
        local b=makeButton(body, string.char(64+i)..". "..option,UDim2.new(1,-8,0,43),optionTop,Color3.fromRGB(55,125,165))
        optionTop += UDim2.fromOffset(0,50)
        b.MouseButton1Click:Connect(function()
            if waitingFeedback then return end
            waitingFeedback=true; selectedIndex=i
            for _, child in ipairs(body:GetChildren()) do if child:IsA("TextButton") then child.AutoButtonColor=false end end
            remotes.SubmitAnswer:FireServer(currentCase.id,questionIndex,i)
        end)
    end
end

remotes.OpenDepartment.OnClientEvent:Connect(showDepartment)
remotes.StartCase.OnClientEvent:Connect(function(caseInfo)
    currentCase=caseInfo; questionIndex=1; selectedIndex=nil; waitingFeedback=false; showQuestion()
end)
remotes.SubmitAnswer.OnClientEvent:Connect(function(result)
    if not currentCase or result.questionIndex~=questionIndex then return end
    local old=body:FindFirstChildWhichIsA("TextLabel")
    local feedbackText=(result.correct and "BENAR! +"..result.earned.." poin. " or "BELUM TEPAT. ").."\nJawaban: "..result.correctText.."\n"..result.explanation
    local feedback=label(body,feedbackText,UDim2.new(0,4,1,-104),UDim2.new(1,-8,0,75),13,result.correct and Color3.fromRGB(20,120,70) or Color3.fromRGB(170,75,45))
    local nextButton=makeButton(body,questionIndex < #currentCase.questions and "Soal Berikutnya" or "Selesaikan Kasus",UDim2.new(1,-8,0,42),UDim2.new(0,4,1,-46),Color3.fromRGB(25,135,95))
    nextButton.MouseButton1Click:Connect(function()
        if questionIndex < #currentCase.questions then
            questionIndex+=1; waitingFeedback=false; selectedIndex=nil; showQuestion()
        else
            remotes.CompleteCase:FireServer(currentCase.id)
        end
    end)
end)
remotes.CompleteCase.OnClientEvent:Connect(function(result)
    clearBody(); header.Text="KASUS SELESAI"
    label(body,"Kasus: "..result.caseTitle.."\nJawaban benar: "..result.correct.."/"..result.total.."\nTotal poin: "..result.earned.."\n\nTerima kasih telah menyelesaikan simulasi. Pilih terminal departemen lain untuk melanjutkan.",UDim2.fromOffset(8,20),UDim2.new(1,-16,0,180),20,Color3.fromRGB(25,75,105))
    currentCase=nil
end)
remotes.GameMessage.OnClientEvent:Connect(showMessage)

-- Tombol leaderboard yang dapat digunakan di desktop maupun layar sentuh.
local leaderboardButton=makeButton(gui,"LEADERBOARD",UDim2.fromOffset(145,42),UDim2.new(1,-158,0,16),Color3.fromRGB(30,90,140))
local boardFrame=Instance.new("Frame"); boardFrame.Size=UDim2.fromScale(0.62,0.55); boardFrame.Position=UDim2.fromScale(0.19,0.22); boardFrame.BackgroundColor3=Color3.fromRGB(245,248,252); boardFrame.Visible=false; boardFrame.Parent=gui; corner(boardFrame,14)
local boardTitle=label(boardFrame,"LEADERBOARD MAHASISWA",UDim2.fromOffset(12,10),UDim2.new(1,-24,0,40),20,Color3.fromRGB(25,65,95)); boardTitle.Font=Enum.Font.GothamBold
local boardText=label(boardFrame,"Memuat peringkat...",UDim2.fromOffset(14,58),UDim2.new(1,-28,1,-110),17)
local boardClose=makeButton(boardFrame,"Tutup",UDim2.fromOffset(90,36),UDim2.new(1,-102,1,-46),Color3.fromRGB(100,110,125))
leaderboardButton.MouseButton1Click:Connect(function() boardFrame.Visible=true; boardText.Text="Memuat peringkat..."; remotes.RequestLeaderboard:FireServer() end)
boardClose.MouseButton1Click:Connect(function() boardFrame.Visible=false end)
remotes.RequestLeaderboard.OnClientEvent:Connect(function(rows)
    if #rows==0 then boardText.Text="Belum ada data leaderboard. Aktifkan API Services di Roblox Studio dan selesaikan kasus untuk mulai mengumpulkan poin."; return end
    local lines={}
    for _, row in ipairs(rows) do table.insert(lines,string.format("%02d. %s  -  %d poin",row.rank,row.name,row.points)) end
    boardText.Text=table.concat(lines,"\n")
end)
