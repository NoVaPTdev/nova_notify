--[[
    NOVA Framework - Notification Client
    Sistema de notificações com 16 tipos
]]

-- Tipos válidos
local validTypes = {
    ["info"]=true, ["warning"]=true, ["success"]=true, ["error"]=true,
    ["police"]=true, ["phone"]=true, ["money"]=true, ["mechanic"]=true,
    ["medical"]=true, ["radio"]=true, ["location"]=true, ["gang"]=true,
    ["locked"]=true, ["action"]=true, ["car-lock"]=true, ["car-unlock"]=true,
}

-- Mapeamento de compatibilidade
local typeMapping = {
    ["inform"]  = "info",
    ["primary"] = "info",
}

-- ============================================================
-- NOTIFICAÇÕES
-- ============================================================

---@param notifyType string Tipo da notificação
---@param title string Título da notificação
---@param message? string Mensagem da notificação (opcional)
---@param duration? number Duração em ms
local function sendNotification(notifyType, title, message, duration)
    -- Normalizar tipo
    if not notifyType or notifyType == "" then
        notifyType = "info"
    end

    -- Mapeamento de compatibilidade
    notifyType = typeMapping[notifyType] or notifyType

    -- Validar tipo
    if not validTypes[notifyType] then
        notifyType = "info"
    end

    -- Compatibilidade: se 'title' parece ser a mensagem completa
    -- (chamado com formato antigo: sendNotification(type, text, duration))
    if not message and type(title) == "string" then
        message = title
        title = nil
    end

    -- Se title é um número, é na verdade o duration (formato antigo)
    if type(message) == "number" and not duration then
        duration = message
        message = title
        title = nil
    end

    -- Defaults
    title = title or ""
    message = message or ""
    if not duration or type(duration) ~= "number" or duration <= 0 then
        duration = Config.DefaultDuration or 5000
    end

    SendNUIMessage({
        action = "notification",
        type = notifyType,
        title = title,
        message = message,
        duration = duration,
    })
end

-- ============================================================
-- NUI CALLBACKS
-- ============================================================

RegisterNUICallback("closeUI", function(data, cb)
    cb("ok")
end)

-- ============================================================
-- EVENTOS (compatibilidade NOVA + genérico)
-- ============================================================

-- Evento principal do NOVA Framework
RegisterNetEvent('nova:client:notify', function(data)
    if type(data) == 'table' then
        sendNotification(data.type, data.title or data.message, data.message, data.duration)
    end
end)

-- Evento direto (tipo, texto, duração) - formato antigo
RegisterNetEvent('nova_notify:send', function(notifyType, text, duration)
    sendNotification(notifyType, text, nil, duration)
end)

-- Evento novo com título + mensagem
RegisterNetEvent('nova_notify:sendFull', function(notifyType, title, message, duration)
    sendNotification(notifyType, title, message, duration)
end)

-- ============================================================
-- EXPORTS
-- ============================================================

-- Export principal (tipo, título/texto, mensagem, duração)
exports("SendNotification", sendNotification)
exports("Notify", sendNotification)

-- Atalhos por tipo (texto, duração) - compatibilidade
exports("Success", function(text, duration)
    sendNotification("success", text, nil, duration)
end)

exports("Info", function(text, duration)
    sendNotification("info", text, nil, duration)
end)

exports("Error", function(text, duration)
    sendNotification("error", text, nil, duration)
end)

exports("Warning", function(text, duration)
    sendNotification("warning", text, nil, duration)
end)

-- Novos atalhos por tipo
exports("Police", function(title, message, duration)
    sendNotification("police", title, message, duration)
end)

exports("Phone", function(title, message, duration)
    sendNotification("phone", title, message, duration)
end)

exports("Money", function(title, message, duration)
    sendNotification("money", title, message, duration)
end)

exports("Mechanic", function(title, message, duration)
    sendNotification("mechanic", title, message, duration)
end)

exports("Medical", function(title, message, duration)
    sendNotification("medical", title, message, duration)
end)

exports("CarLock", function(message, duration)
    sendNotification("car-lock", "Vehicle Locked", message, duration)
end)

exports("CarUnlock", function(message, duration)
    sendNotification("car-unlock", "Vehicle Unlocked", message, duration)
end)

-- ============================================================
-- COMANDOS DE TESTE (admin)
-- ============================================================

RegisterCommand('ntfs', function()
    sendNotification("success", "Success", "Operation completed successfully!", 6000)
end, false)

RegisterCommand('ntfi', function()
    sendNotification("info", "Information", "Server restart in 30 minutes", 6000)
end, false)

RegisterCommand('ntfe', function()
    sendNotification("error", "Error", "Something went wrong!", 6000)
end, false)

RegisterCommand('ntfw', function()
    sendNotification("warning", "Warning", "You should eat something soon", 6000)
end, false)

RegisterCommand('ntfp', function()
    sendNotification("police", "Dispatch Alert", "10-80 pursuit on Route 68", 6000)
end, false)

RegisterCommand('ntfm', function()
    sendNotification("money", "Bank Transfer", "Received $15,000", 6000)
end, false)

RegisterCommand('ntfl', function()
    sendNotification("car-lock", "Vehicle Locked", "Your vehicle has been locked", 5000)
end, false)
