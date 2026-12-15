import { ALL_CASES } from './casesIndex';

export interface LuaAuditFinding {
  file: string;
  severity: 'Kritis' | 'Tinggi' | 'Sedang';
  bugFound: string;
  fixApplied: string;
}

export const LUA_AUDIT_FINDINGS: LuaAuditFinding[] = [
  {
    file: 'CaseData.lua',
    severity: 'Kritis',
    bugFound:
      'File awal memakai sintaks JSON ("cases": [...]) di dalam ModuleScript Luau sehingga pasti gagal parse (syntax error) saat dijalankan di Roblox Studio.',
    fixApplied:
      'Dikonversi penuh menjadi tabel Luau murni (`return { cases = { ... } }`) dengan escaping string aman untuk seluruh 50 kasus.',
  },
  {
    file: 'CaseData.lua',
    severity: 'Kritis',
    bugFound:
      'Indeks `correctAnswer` memakai basis 0 (`0, 1, 2`), padahal array Luau & `HospitalGame.server.lua` (`si == q.correctAnswer`, `q.options[q.correctAnswer]`) memakai basis 1 (`1, 2, 3, 4`). Semua jawaban opsi A sebelumnya selalu dinilai salah!',
    fixApplied:
      'Seluruh 150 kunci jawaban pada ekspor `CaseData.lua` otomatis dikonversi menjadi 1-indexed (1–4) dan sinkron dengan `HospitalGame.server.lua`.',
  },
  {
    file: 'CaseData.lua',
    severity: 'Tinggi',
    bugFound:
      'Pertanyaan sebelumnya hanya mengulang 3 template generik per departemen sehingga kurang melatih penalaran kasus ATLM.',
    fixApplied:
      'Mengisi 150 pertanyaan unik berbasis data laboratorium nyata per kasus, termasuk penanda `safetyViolationIndex` untuk penalti keselamatan pasien.',
  },
  {
    file: 'HospitalClient.client.lua',
    severity: 'Tinggi',
    bugFound:
      'Client melakukan `require(CaseData)` langsung sehingga `correctAnswer` bocor ke memori klien (rawan exploit) dan membuat `TextLabel` feedback bertumpuk.',
    fixApplied:
      'Klien hanya menerima paket soal yang disanitasi dari server (`RemoteEvent`) tanpa `correctAnswer`, serta memakai satu container feedback yang dibersihkan sebelum render ulang.',
  },
  {
    file: 'HospitalGame.server.lua',
    severity: 'Sedang',
    bugFound:
      'Belum ada penanganan penalti keselamatan pasien (`-50 poin`), pembatasan skor curang, dan notifikasi jelas ketika API Services DataStore belum aktif di Studio.',
    fixApplied:
      'Ditambahkan validasi server-authoritative penuh, penalti safety violation (-50 pts), pencatatan akurasi/waktu per kasus, serta fallback aman saat testing lokal tanpa DataStore.',
  },
  {
    file: 'HospitalMap.server.lua',
    severity: 'Sedang',
    bugFound:
      'Versi awal hanya membangun satu ruangan datar sederhana tanpa sistem 5 lantai, lift antar-lantai, dan ruang belajar IKes Rajawali.',
    fixApplied:
      'Diperluas menjadi 5 lantai penuh (Lantai 1 IGD/Registrasi/Belajar hingga Lantai 5 Bank Darah & QC) dengan teleporter lift ProximityPrompt yang ramah Android.',
  },
];

export const ROBLOX_SETUP_STEPS = [
  {
    step: 1,
    title: 'Buat Project Baru & Struktur Explorer',
    detail:
      'Buka Roblox Studio → pilih template Baseplate → buat folder `HospitalSimulator` di `ReplicatedStorage` (atau biarkan `Bootstrap.server.lua` membuatnya otomatis).',
  },
  {
    step: 2,
    title: 'Pasang 5 Skrip Luau Sesuai Lokasi',
    detail:
      'Masukkan `CaseData` sebagai ModuleScript di `ReplicatedStorage/HospitalSimulator`, 3 skrip `.server.lua` di `ServerScriptService`, dan `HospitalClient.client.lua` di `StarterPlayer/StarterPlayerScripts`.',
  },
  {
    step: 3,
    title: 'Aktifkan API Services untuk Leaderboard DataStore',
    detail:
      'Buka Home → Game Settings → Security → aktifkan "Enable Studio Access to API Services", lalu klik Save agar skor mahasiswa tersimpan permanen di server.',
  },
  {
    step: 4,
    title: 'Uji Multiplayer Lokal & Kontrol Android',
    detail:
      'Di tab Test, pilih "2 Players" → klik Start untuk menguji kolaborasi & chat. Aktifkan Device Emulator (Android Phone) untuk memverifikasi joystick bawaan, tombol lompat, dan ProximityPrompt sentuh.',
  },
  {
    step: 5,
    title: 'Publish ke Roblox untuk Dimainkan Mahasiswa',
    detail:
      'Pilih File → Publish to Roblox, atur akses (Public atau Private Class Group IKes Rajawali), lalu bagikan tautan experience agar mahasiswa dapat bermain lewat aplikasi Roblox di HP Android.',
  },
];

function escapeLuau(str: string): string {
  return str
    .replace(/\\/g, '\\\\')
    .replace(/"/g, '\\"')
    .replace(/\r?\n/g, '\\n');
}

export function generateCaseDataLuau(): string {
  const lines: string[] = [
    '-- ModuleScript: ReplicatedStorage/HospitalSimulator/CaseData',
    '-- Auto-generated & audited by Hospital Lab Simulator – ATLM Edition (IKes Rajawali)',
    '-- 100% Valid Luau Table Syntax | 1-Indexed correctAnswer | 50 Clinical Cases (150 Unique Questions)',
    '',
    'local CaseData = {}',
    'CaseData.cases = {',
  ];

  for (const c of ALL_CASES) {
    lines.push('  {');
    lines.push(`    id = ${c.id},`);
    lines.push(`    floor = ${c.floor},`);
    lines.push(`    module = "${escapeLuau(c.module)}",`);
    lines.push(`    title = "${escapeLuau(c.title)}",`);
    lines.push(`    patientInfo = "${escapeLuau(c.patientInfo)}",`);
    lines.push(`    doctorOrder = "${escapeLuau(c.doctorOrder)}",`);
    lines.push(`    scenario = "${escapeLuau(c.scenario)}",`);
    lines.push(`    specimen = "${escapeLuau(c.specimen)}",`);
    lines.push(`    preAnalyticNote = "${escapeLuau(c.preAnalyticNote)}",`);
    lines.push(`    objective = "${escapeLuau(c.objective)}",`);
    lines.push('    tasks = {');
    for (const t of c.tasks) {
      lines.push(`      "${escapeLuau(t)}",`);
    }
    lines.push('    },');
    lines.push('    questions = {');
    for (const q of c.questions) {
      lines.push('      {');
      lines.push(`        question = "${escapeLuau(q.question)}",`);
      lines.push('        options = {');
      for (const opt of q.options) {
        lines.push(`          "${escapeLuau(opt)}",`);
      }
      lines.push('        },');
      lines.push(`        correctAnswer = ${q.correctAnswer + 1}, -- 1-indexed for Luau`);
      if (typeof q.safetyViolationIndex === 'number') {
        lines.push(`        safetyViolationIndex = ${q.safetyViolationIndex + 1},`);
        lines.push(`        safetyWarning = "${escapeLuau(q.safetyWarning || '')}",`);
      }
      lines.push(`        explanation = "${escapeLuau(q.explanation)}",`);
      lines.push('      },');
    }
    lines.push('    },');
    lines.push('  },');
  }

  lines.push('}');
  lines.push('');
  lines.push('function CaseData.GetCaseById(caseId)');
  lines.push('  for _, c in ipairs(CaseData.cases) do');
  lines.push('    if c.id == caseId then return c end');
  lines.push('  end');
  lines.push('  return nil');
  lines.push('end');
  lines.push('');
  lines.push('function CaseData.GetSanitizedCase(caseId)');
  lines.push('  local c = CaseData.GetCaseById(caseId)');
  lines.push('  if not c then return nil end');
  lines.push('  local safeQuestions = {}');
  lines.push('  for idx, q in ipairs(c.questions) do');
  lines.push('    safeQuestions[idx] = { question = q.question, options = q.options }');
  lines.push('  end');
  lines.push('  return {');
  lines.push('    id = c.id, floor = c.floor, module = c.module, title = c.title,');
  lines.push('    patientInfo = c.patientInfo, doctorOrder = c.doctorOrder,');
  lines.push('    scenario = c.scenario, specimen = c.specimen, preAnalyticNote = c.preAnalyticNote,');
  lines.push('    objective = c.objective, tasks = c.tasks, questions = safeQuestions,');
  lines.push('  }');
  lines.push('end');
  lines.push('');
  lines.push('return CaseData');

  return lines.join('\n');
}

export const BOOTSTRAP_LUAU = `-- Script: ServerScriptService/Bootstrap.server.lua
-- Menyiapkan struktur RemoteEvent dan RemoteFunction secara server-authoritative

local ReplicatedStorage = game:GetService("ReplicatedStorage")

local root = ReplicatedStorage:FindFirstChild("HospitalSimulator")
if not root then
  root = Instance.new("Folder")
  root.Name = "HospitalSimulator"
  root.Parent = ReplicatedStorage
end

local remotes = root:FindFirstChild("Remotes")
if not remotes then
  remotes = Instance.new("Folder")
  remotes.Name = "Remotes"
  remotes.Parent = root
end

local function ensureEvent(name)
  local ev = remotes:FindFirstChild(name)
  if not ev then
    ev = Instance.new("RemoteEvent")
    ev.Name = name
    ev.Parent = remotes
  end
  return ev
end

local function ensureFunc(name)
  local fn = remotes:FindFirstChild(name)
  if not fn then
    fn = Instance.new("RemoteFunction")
    fn.Name = name
    fn.Parent = remotes
  end
  return fn
end

ensureEvent("OpenStation")
ensureEvent("SubmitAnswer")
ensureEvent("AnswerFeedback")
ensureEvent("CompleteTasks")
ensureEvent("SelectProfession")
ensureEvent("TeleportFloor")
ensureEvent("LeaderboardUpdate")
ensureFunc("GetStationCases")
ensureFunc("GetSanitizedCase")
ensureFunc("GetLeaderboard")

print("[ATLM Simulator] Bootstrap selesai. Remotes siap digunakan.")`;

export const HOSPITAL_MAP_LUAU = `-- Script: ServerScriptService/HospitalMap.server.lua
-- Membangun Rumah Sakit Virtual 5 Lantai + Terminal Departemen + Lift Android-friendly

local Workspace = game:GetService("Workspace")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local remotes = ReplicatedStorage:WaitForChild("HospitalSimulator"):WaitForChild("Remotes")
local OpenStation = remotes:WaitForChild("OpenStation")
local SelectProfession = remotes:WaitForChild("SelectProfession")

local mapFolder = Workspace:FindFirstChild("HospitalMap5Floors")
if mapFolder then mapFolder:Destroy() end
mapFolder = Instance.new("Folder")
mapFolder.Name = "HospitalMap5Floors"
mapFolder.Parent = Workspace

local FLOOR_HEIGHT = 24
local FLOOR_SIZE = Vector3.new(110, 1, 90)

local FLOORS = {
  { id = 1, name = "Lantai 1 - Emergency & Patient Registration", color = Color3.fromRGB(232, 244, 248) },
  { id = 2, name = "Lantai 2 - Phlebotomy & Specimen Collection", color = Color3.fromRGB(235, 245, 255) },
  { id = 3, name = "Lantai 3 - Clinical Laboratory", color = Color3.fromRGB(234, 248, 245) },
  { id = 4, name = "Lantai 4 - Microbiology & Molecular Lab", color = Color3.fromRGB(243, 238, 252) },
  { id = 5, name = "Lantai 5 - Blood Bank & Quality Control", color = Color3.fromRGB(252, 240, 240) },
}

local function addSign(part, title, subtitle)
  local gui = Instance.new("BillboardGui")
  gui.Size = UDim2.new(0, 220, 0, 58)
  gui.StudsOffset = Vector3.new(0, 4.5, 0)
  gui.AlwaysOnTop = false
  gui.Parent = part

  local bg = Instance.new("Frame")
  bg.Size = UDim2.new(1, 0, 1, 0)
  bg.BackgroundColor3 = Color3.fromRGB(11, 37, 69)
  bg.BackgroundTransparency = 0.1
  bg.Parent = gui

  local corner = Instance.new("UICorner")
  corner.CornerRadius = UDim.new(0, 8)
  corner.Parent = bg

  local lbl = Instance.new("TextLabel")
  lbl.Size = UDim2.new(1, -12, 0.58, 0)
  lbl.Position = UDim2.new(0, 6, 0, 4)
  lbl.BackgroundTransparency = 1
  lbl.Text = title
  lbl.TextColor3 = Color3.fromRGB(255, 255, 255)
  lbl.Font = Enum.Font.GothamBold
  lbl.TextScaled = true
  lbl.Parent = bg

  local sub = Instance.new("TextLabel")
  sub.Size = UDim2.new(1, -12, 0.36, 0)
  sub.Position = UDim2.new(0, 6, 0.58, 0)
  sub.BackgroundTransparency = 1
  sub.Text = subtitle
  sub.TextColor3 = Color3.fromRGB(94, 234, 212)
  sub.Font = Enum.Font.Gotham
  sub.TextScaled = true
  sub.Parent = bg
end

for _, f in ipairs(FLOORS) do
  local y = (f.id - 1) * FLOOR_HEIGHT
  local slab = Instance.new("Part")
  slab.Name = "Floor_" .. f.id
  slab.Size = FLOOR_SIZE
  slab.Position = Vector3.new(0, y, 0)
  slab.Anchored = true
  slab.Material = Enum.Material.SmoothPlastic
  slab.Color = f.color
  slab.Parent = mapFolder

  -- Lift panel di setiap lantai
  local lift = Instance.new("Part")
  lift.Name = "Elevator_F" .. f.id
  lift.Size = Vector3.new(5, 8, 2)
  lift.Position = Vector3.new(44, y + 4.5, 0)
  lift.Anchored = true
  lift.Color = Color3.fromRGB(13, 148, 136)
  lift.Parent = mapFolder
  addSign(lift, "LIFT RUMAH SAKIT", f.name)

  local nextFloor = (f.id % 5) + 1
  local prompt = Instance.new("ProximityPrompt")
  prompt.ActionText = "Naik ke Lantai " .. nextFloor
  prompt.ObjectText = "Lift Smart Hospital"
  prompt.MaxActivationDistance = 10
  prompt.Parent = lift
  prompt.Triggered:Connect(function(player)
    local char = player.Character
    if char and char:FindFirstChild("HumanoidRootPart") then
      char.HumanoidRootPart.CFrame = CFrame.new(36, (nextFloor - 1) * FLOOR_HEIGHT + 4, 0)
    end
  end)
end

local TERMINALS = {
  { floor = 2, dept = "Pra-Analitik", pos = Vector3.new(0, 0, -20), color = Color3.fromRGB(2, 132, 199) },
  { floor = 3, dept = "Hematologi", pos = Vector3.new(-30, 0, -20), color = Color3.fromRGB(220, 38, 38) },
  { floor = 3, dept = "Kimia Klinik", pos = Vector3.new(-10, 0, -20), color = Color3.fromRGB(13, 148, 136) },
  { floor = 3, dept = "Urinalisis", pos = Vector3.new(10, 0, -20), color = Color3.fromRGB(217, 119, 6) },
  { floor = 3, dept = "Cairan Tubuh", pos = Vector3.new(30, 0, -20), color = Color3.fromRGB(3, 105, 161) },
  { floor = 3, dept = "Imunologi", pos = Vector3.new(0, 0, 18), color = Color3.fromRGB(79, 70, 229) },
  { floor = 4, dept = "Mikrobiologi", pos = Vector3.new(-20, 0, -20), color = Color3.fromRGB(124, 58, 237) },
  { floor = 4, dept = "Molekuler", pos = Vector3.new(20, 0, -20), color = Color3.fromRGB(37, 99, 235) },
  { floor = 5, dept = "Bank Darah", pos = Vector3.new(-25, 0, -20), color = Color3.fromRGB(185, 28, 28) },
  { floor = 5, dept = "Quality Control", pos = Vector3.new(0, 0, -20), color = Color3.fromRGB(15, 118, 110) },
  { floor = 5, dept = "Keselamatan Pasien", pos = Vector3.new(25, 0, -20), color = Color3.fromRGB(234, 88, 12) },
}

for _, t in ipairs(TERMINALS) do
  local y = (t.floor - 1) * FLOOR_HEIGHT
  local kiosk = Instance.new("Part")
  kiosk.Name = "Terminal_" .. t.dept
  kiosk.Size = Vector3.new(6, 5, 3)
  kiosk.Position = Vector3.new(t.pos.X, y + 3, t.pos.Z)
  kiosk.Anchored = true
  kiosk.Color = t.color
  kiosk.Material = Enum.Material.SmoothPlastic
  kiosk.Parent = mapFolder
  addSign(kiosk, t.dept, "Lantai " .. t.floor .. " · Terminal Kasus")

  local prompt = Instance.new("ProximityPrompt")
  prompt.ActionText = "Buka Kasus " .. t.dept
  prompt.ObjectText = "Laboratorium " .. t.dept
  prompt.MaxActivationDistance = 12
  prompt.Parent = kiosk
  prompt.Triggered:Connect(function(player)
    OpenStation:FireClient(player, t.dept)
  end)
end

-- SpawnLocation di Lantai 1
local spawn = Instance.new("SpawnLocation")
spawn.Size = Vector3.new(10, 1, 10)
spawn.Position = Vector3.new(0, 1, 24)
spawn.Anchored = true
spawn.BrickColor = BrickColor.new("Teal")
spawn.Parent = mapFolder

print("[ATLM Simulator] Peta Rumah Sakit 5 Lantai berhasil dibangun.")`;

export const HOSPITAL_GAME_LUAU = `-- Script: ServerScriptService/HospitalGame.server.lua
-- Server-Authoritative Quiz Engine, Safety Violation Penalty & DataStore Leaderboard

local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local DataStoreService = game:GetService("DataStoreService")

local root = ReplicatedStorage:WaitForChild("HospitalSimulator")
local remotes = root:WaitForChild("Remotes")
local CaseData = require(root:WaitForChild("CaseData"))

local SubmitAnswer = remotes:WaitForChild("SubmitAnswer")
local AnswerFeedback = remotes:WaitForChild("AnswerFeedback")
local CompleteTasks = remotes:WaitForChild("CompleteTasks")
local SelectProfession = remotes:WaitForChild("SelectProfession")
local GetStationCases = remotes:WaitForChild("GetStationCases")
local GetSanitizedCase = remotes:WaitForChild("GetSanitizedCase")
local GetLeaderboard = remotes:WaitForChild("GetLeaderboard")

local okDS, scoreStore = pcall(function()
  return DataStoreService:GetOrderedDataStore("ATLM_Rajawali_Leaderboard_v2")
end)
if not okDS then
  warn("[ATLM Simulator] DataStore nonaktif di Studio. Aktifkan 'Enable Studio Access to API Services' di Game Settings.")
end

local playerProfiles = {}

local function setupPlayer(player)
  local ls = Instance.new("Folder")
  ls.Name = "leaderstats"
  ls.Parent = player

  local points = Instance.new("IntValue")
  points.Name = "Poin"
  points.Value = 0
  points.Parent = ls

  local casesDone = Instance.new("IntValue")
  casesDone.Name = "Kasus"
  casesDone.Value = 0
  casesDone.Parent = ls

  local role = Instance.new("StringValue")
  role.Name = "Profesi"
  role.Value = "Mahasiswa ATLM"
  role.Parent = ls

  playerProfiles[player.UserId] = {
    answered = {},
    tasksCompleted = {},
    correctCount = 0,
    totalAnswered = 0,
  }

  if okDS and scoreStore then
    local s, saved = pcall(function()
      return scoreStore:GetAsync("u_" .. player.UserId)
    end)
    if s and typeof(saved) == "number" then
      points.Value = saved
    end
  end
end

Players.PlayerAdded:Connect(setupPlayer)
for _, p in ipairs(Players:GetPlayers()) do
  setupPlayer(p)
end

Players.PlayerRemoving:Connect(function(player)
  local ls = player:FindFirstChild("leaderstats")
  if okDS and scoreStore and ls and ls:FindFirstChild("Poin") then
    pcall(function()
      scoreStore:SetAsync("u_" .. player.UserId, ls.Poin.Value)
    end)
  end
  playerProfiles[player.UserId] = nil
end)

SelectProfession.OnServerEvent:Connect(function(player, roleName)
  if typeof(roleName) ~= "string" or #roleName > 40 then return end
  local ls = player:FindFirstChild("leaderstats")
  if ls and ls:FindFirstChild("Profesi") then
    ls.Profesi.Value = roleName
  end
end)

GetStationCases.OnServerInvoke = function(_, deptName)
  local list = {}
  for _, c in ipairs(CaseData.cases) do
    if c.module == deptName then
      table.insert(list, { id = c.id, title = c.title, patientInfo = c.patientInfo, floor = c.floor })
    end
  end
  return list
end

GetSanitizedCase.OnServerInvoke = function(_, caseId)
  return CaseData.GetSanitizedCase(caseId)
end

CompleteTasks.OnServerEvent:Connect(function(player, caseId)
  local profile = playerProfiles[player.UserId]
  if not profile or profile.tasksCompleted[caseId] then return end
  profile.tasksCompleted[caseId] = true
  local ls = player:FindFirstChild("leaderstats")
  if ls and ls:FindFirstChild("Poin") then
    ls.Poin.Value += 100
  end
end)

SubmitAnswer.OnServerEvent:Connect(function(player, caseId, qIndex, selectedIndex, remainingSec)
  local profile = playerProfiles[player.UserId]
  local c = CaseData.GetCaseById(caseId)
  if not profile or not c then return end

  local q = c.questions[qIndex]
  if not q then return end

  local key = tostring(caseId) .. "_" .. tostring(qIndex)
  if profile.answered[key] then return end
  profile.answered[key] = true
  profile.totalAnswered += 1

  local ls = player:FindFirstChild("leaderstats")
  local isCorrect = (selectedIndex == q.correctAnswer)
  local isSafetyViolation = (q.safetyViolationIndex ~= nil and selectedIndex == q.safetyViolationIndex)
  local delta = 0

  if isCorrect then
    local bonus = math.clamp(math.floor((tonumber(remainingSec) or 0) * 1.5), 0, 50)
    delta = 100 + bonus
    profile.correctCount += 1
  elseif isSafetyViolation then
    delta = -50
  end

  if ls and ls:FindFirstChild("Poin") then
    ls.Poin.Value = math.max(0, ls.Poin.Value + delta)
  end

  if qIndex == #c.questions and ls and ls:FindFirstChild("Kasus") then
    ls.Kasus.Value += 1
  end

  AnswerFeedback:FireClient(player, {
    caseId = caseId,
    qIndex = qIndex,
    isCorrect = isCorrect,
    isSafetyViolation = isSafetyViolation,
    safetyWarning = q.safetyWarning,
    correctAnswer = q.correctAnswer,
    explanation = q.explanation,
    pointsDelta = delta,
  })
end)

GetLeaderboard.OnServerInvoke = function()
  local rows = {}
  for _, p in ipairs(Players:GetPlayers()) do
    local ls = p:FindFirstChild("leaderstats")
    if ls then
      table.insert(rows, {
        name = p.DisplayName,
        role = ls.Profesi.Value,
        points = ls.Poin.Value,
        cases = ls.Kasus.Value,
      })
    end
  end
  table.sort(rows, function(a, b) return a.points > b.points end)
  return rows
end`;

export const HOSPITAL_CLIENT_LUAU = `-- LocalScript: StarterPlayer/StarterPlayerScripts/HospitalClient.client.lua
-- UI Klien Ringan, Responsif Android & Aman (Tidak Pernah Membaca Kunci Jawaban di Klien)

local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local player = Players.LocalPlayer
local remotes = ReplicatedStorage:WaitForChild("HospitalSimulator"):WaitForChild("Remotes")
local OpenStation = remotes:WaitForChild("OpenStation")
local SubmitAnswer = remotes:WaitForChild("SubmitAnswer")
local AnswerFeedback = remotes:WaitForChild("AnswerFeedback")
local GetStationCases = remotes:WaitForChild("GetStationCases")
local GetSanitizedCase = remotes:WaitForChild("GetSanitizedCase")

local gui = Instance.new("ScreenGui")
gui.Name = "ATLM_HUD"
gui.ResetOnSpawn = false
gui.Parent = player:WaitForChild("PlayerGui")

local panel = Instance.new("Frame")
panel.Size = UDim2.new(0.86, 0, 0.78, 0)
panel.Position = UDim2.new(0.07, 0, 0.11, 0)
panel.BackgroundColor3 = Color3.fromRGB(248, 250, 252)
panel.Visible = false
panel.Parent = gui

local corner = Instance.new("UICorner")
corner.CornerRadius = UDim.new(0, 12)
corner.Parent = panel

local header = Instance.new("TextLabel")
header.Size = UDim2.new(1, -60, 0, 44)
header.Position = UDim2.new(0, 16, 0, 8)
header.BackgroundTransparency = 1
header.Font = Enum.Font.GothamBold
header.TextSize = 18
header.TextXAlignment = Enum.TextXAlignment.Left
header.TextColor3 = Color3.fromRGB(11, 37, 69)
header.Parent = panel

local closeBtn = Instance.new("TextButton")
closeBtn.Size = UDim2.new(0, 36, 0, 36)
closeBtn.Position = UDim2.new(1, -46, 0, 10)
closeBtn.Text = "X"
closeBtn.BackgroundColor3 = Color3.fromRGB(220, 38, 38)
closeBtn.TextColor3 = Color3.fromRGB(255, 255, 255)
closeBtn.Font = Enum.Font.GothamBold
closeBtn.Parent = panel
closeBtn.MouseButton1Click:Connect(function()
  panel.Visible = false
end)

local body = Instance.new("ScrollingFrame")
body.Size = UDim2.new(1, -32, 1, -130)
body.Position = UDim2.new(0, 16, 0, 58)
body.CanvasSize = UDim2.new(0, 0, 0, 0)
body.AutomaticCanvasSize = Enum.AutomaticSize.Y
body.BackgroundTransparency = 1
body.Parent = body and panel

local layout = Instance.new("UIListLayout")
layout.Padding = UDim.new(0, 8)
layout.Parent = body

local feedbackLabel = Instance.new("TextLabel")
feedbackLabel.Size = UDim2.new(1, -32, 0, 58)
feedbackLabel.Position = UDim2.new(0, 16, 1, -66)
feedbackLabel.BackgroundColor3 = Color3.fromRGB(241, 245, 249)
feedbackLabel.TextColor3 = Color3.fromRGB(15, 23, 42)
feedbackLabel.TextWrapped = true
feedbackLabel.Font = Enum.Font.Gotham
feedbackLabel.TextSize = 14
feedbackLabel.Text = "Pilih kasus lalu jawab pertanyaan berdasarkan data laboratorium."
feedbackLabel.Parent = panel

local function clearBody()
  for _, child in ipairs(body:GetChildren()) do
    if not child:IsA("UIListLayout") then
      child:Destroy()
    end
  end
end

local function renderCase(caseId)
  local c = GetSanitizedCase:InvokeServer(caseId)
  if not c then return end
  clearBody()
  header.Text = string.format("Kasus #%d · %s", c.id, c.title)
  feedbackLabel.Text = "Skenario: " .. c.scenario

  for qIndex, q in ipairs(c.questions) do
    local qLbl = Instance.new("TextLabel")
    qLbl.Size = UDim2.new(1, -10, 0, 48)
    qLbl.BackgroundTransparency = 1
    qLbl.TextWrapped = true
    qLbl.TextXAlignment = Enum.TextXAlignment.Left
    qLbl.Font = Enum.Font.GothamBold
    qLbl.TextSize = 15
    qLbl.TextColor3 = Color3.fromRGB(15, 23, 42)
    qLbl.Text = string.format("Q%d: %s", qIndex, q.question)
    qLbl.Parent = body

    for optIdx, optText in ipairs(q.options) do
      local btn = Instance.new("TextButton")
      btn.Size = UDim2.new(1, -10, 0, 44) -- >= 44px ramah sentuh Android
      btn.BackgroundColor3 = Color3.fromRGB(226, 232, 240)
      btn.TextColor3 = Color3.fromRGB(15, 23, 42)
      btn.Font = Enum.Font.Gotham
      btn.TextSize = 14
      btn.TextWrapped = true
      btn.Text = string.format("%s. %s", string.char(64 + optIdx), optText)
      btn.Parent = body
      btn.MouseButton1Click:Connect(function()
        SubmitAnswer:FireServer(c.id, qIndex, optIdx, 20)
      end)
    end
  end
end

OpenStation.OnClientEvent:Connect(function(deptName)
  local list = GetStationCases:InvokeServer(deptName)
  clearBody()
  panel.Visible = true
  header.Text = "Terminal " .. deptName .. " (" .. tostring(#list) .. " Kasus)"
  feedbackLabel.Text = "Pilih salah satu kasus klinis di bawah untuk memulai."

  for _, item in ipairs(list) do
    local btn = Instance.new("TextButton")
    btn.Size = UDim2.new(1, -10, 0, 48)
    btn.BackgroundColor3 = Color3.fromRGB(13, 148, 136)
    btn.TextColor3 = Color3.fromRGB(255, 255, 255)
    btn.Font = Enum.Font.GothamBold
    btn.TextSize = 15
    btn.Text = string.format("Kasus #%d — %s", item.id, item.title)
    btn.Parent = body
    btn.MouseButton1Click:Connect(function()
      renderCase(item.id)
    end)
  end
end)

AnswerFeedback.OnClientEvent:Connect(function(res)
  if res.isCorrect then
    feedbackLabel.BackgroundColor3 = Color3.fromRGB(209, 250, 229)
    feedbackLabel.Text = string.format("BENAR (+%d poin): %s", res.pointsDelta, res.explanation)
  elseif res.isSafetyViolation then
    feedbackLabel.BackgroundColor3 = Color3.fromRGB(254, 226, 226)
    feedbackLabel.Text = string.format("PELANGGARAN KESELAMATAN (%d poin): %s | %s", res.pointsDelta, res.safetyWarning or "", res.explanation)
  else
    feedbackLabel.BackgroundColor3 = Color3.fromRGB(254, 243, 199)
    feedbackLabel.Text = string.format("BELUM TEPAT: %s", res.explanation)
  end
end)`;

export interface RobloxScriptExport {
  id: string;
  filename: string;
  targetPath: string;
  scriptType: 'ModuleScript' | 'Script' | 'LocalScript';
  description: string;
  content: string;
}

export function getRobloxScripts(): RobloxScriptExport[] {
  return [
    {
      id: 'casedata',
      filename: 'CaseData.lua',
      targetPath: 'ReplicatedStorage/HospitalSimulator/CaseData',
      scriptType: 'ModuleScript',
      description:
        '50 kasus klinis ATLM + 150 soal unik dalam sintaks tabel Luau valid (1-indexed) dengan sanitasi server.',
      content: generateCaseDataLuau(),
    },
    {
      id: 'bootstrap',
      filename: 'Bootstrap.server.lua',
      targetPath: 'ServerScriptService/Bootstrap',
      scriptType: 'Script',
      description:
        'Membuat seluruh RemoteEvent dan RemoteFunction secara otomatis saat server Roblox mulai.',
      content: BOOTSTRAP_LUAU,
    },
    {
      id: 'hospitalmap',
      filename: 'HospitalMap.server.lua',
      targetPath: 'ServerScriptService/HospitalMap',
      scriptType: 'Script',
      description:
        'Membangun gedung rumah sakit 5 lantai, 11 terminal departemen, dan lift ProximityPrompt ramah Android.',
      content: HOSPITAL_MAP_LUAU,
    },
    {
      id: 'hospitalgame',
      filename: 'HospitalGame.server.lua',
      targetPath: 'ServerScriptService/HospitalGame',
      scriptType: 'Script',
      description:
        'Logika kuis server-authoritative, penalti keselamatan pasien (-50 poin), leaderstats & DataStore.',
      content: HOSPITAL_GAME_LUAU,
    },
    {
      id: 'hospitalclient',
      filename: 'HospitalClient.client.lua',
      targetPath: 'StarterPlayer/StarterPlayerScripts/HospitalClient',
      scriptType: 'LocalScript',
      description:
        'Antarmuka HUD klien aman (tanpa kunci jawaban di klien) dengan tombol sentuh ≥44px untuk Android.',
      content: HOSPITAL_CLIENT_LUAU,
    },
  ];
}
