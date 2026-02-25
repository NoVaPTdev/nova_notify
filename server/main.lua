--[[
    NOVA Framework - Notification Server
    Exports para enviar notificações do server para jogadores
]]

-- ============================================================
-- FUNÇÕES INTERNAS
-- ============================================================

---@param source number ID do jogador
---@param notifyType string "success" | "info" | "error"
---@param text string Mensagem da notificação
---@param duration? number Duração em ms
local function sendNotification(source, notifyType, text, duration)
    TriggerClientEvent("nova_notify:send", source, notifyType, text, duration)
end

---@param notifyType string "success" | "info" | "error"
---@param text string Mensagem da notificação
---@param duration? number Duração em ms
local function sendNotificationToAll(notifyType, text, duration)
    TriggerClientEvent("nova_notify:send", -1, notifyType, text, duration)
end

-- ============================================================
-- EXPORTS INDIVIDUAIS
-- ============================================================

exports("SendNotification", sendNotification)
exports("Notify", sendNotification)
exports("SendNotificationToAll", sendNotificationToAll)
exports("NotifyAll", sendNotificationToAll)

exports("Success", function(source, text, duration)
    sendNotification(source, "success", text, duration)
end)

exports("Info", function(source, text, duration)
    sendNotification(source, "info", text, duration)
end)

exports("Error", function(source, text, duration)
    sendNotification(source, "error", text, duration)
end)

exports("SuccessAll", function(text, duration)
    sendNotificationToAll("success", text, duration)
end)

exports("InfoAll", function(text, duration)
    sendNotificationToAll("info", text, duration)
end)

exports("ErrorAll", function(text, duration)
    sendNotificationToAll("error", text, duration)
end)

-- ============================================================
-- PRINT DE INÍCIO
-- ============================================================

CreateThread(function()
    print('^2[NOVA] ^7Sistema de notificações carregado (nova_notify)')
end)
