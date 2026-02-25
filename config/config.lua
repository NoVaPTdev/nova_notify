--[[
    NOVA Framework - Notification Config
]]

Config = {}

-- Idioma (en = English, pt = Português)
Config.Locale = "en"

-- Duração padrão das notificações (em ms)
Config.DefaultDuration = 5000

-- Mensagens padrão (usadas quando texto não é fornecido)
Config.DefaultMessages = {
    success = "Operação concluída com sucesso!",
    info = "Mensagem informativa.",
    error = "Ocorreu um erro!",
}

-- Mapeamento de tipos de notificação (compatibilidade com outros sistemas)
Config.TypeMapping = {
    ["inform"]  = "info",    -- ox_lib
    ["primary"] = "info",    -- qb-core
    ["warning"] = "error",   -- common
}
