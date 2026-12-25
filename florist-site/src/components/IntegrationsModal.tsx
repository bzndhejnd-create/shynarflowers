import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Bot,
  Database,
  Search,
  Send,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import {
  detectTelegramChatId,
  getSupabaseConfig,
  getTelegramConfig,
  saveSupabaseConfig,
  saveTelegramConfig,
  sendOrderTelegramAlert,
} from '../services/floristApi';
import { Order, SEMEY_BRANCHES, SHYNAR_PHONE, SupabaseConfig, TelegramConfig } from '../types';

interface IntegrationsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpdated: () => void;
}

export const IntegrationsModal: React.FC<IntegrationsModalProps> = ({
  isOpen,
  onClose,
  onUpdated,
}) => {
  const [tab, setTab] = useState<'cloud' | 'telegram'>('telegram');
  const [tg, setTg] = useState<TelegramConfig>(() => getTelegramConfig());
  const [sb, setSb] = useState<SupabaseConfig>(
    () => getSupabaseConfig() ?? { url: '', anonKey: '' }
  );
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const handleDetectChat = async () => {
    setBusy(true);
    setFeedback(null);
    const res = await detectTelegramChatId(tg.botToken);
    setBusy(false);

    if (res.ok && res.chatId) {
      const updated = { ...tg, chatId: res.chatId, enabled: true };
      setTg(updated);
      saveTelegramConfig(updated);
      onUpdated();
      setFeedback({
        type: 'success',
        message: `Чат найден: ${res.chatTitle} (ID: ${res.chatId})`,
      });
    } else {
      setFeedback({
        type: 'error',
        message: res.error || 'Не удалось определить Chat ID',
      });
    }
  };

  const handleTestTelegram = async () => {
    const cleaned: TelegramConfig = {
      botToken: tg.botToken.trim(),
      chatId: tg.chatId.trim(),
      enabled: true,
    };
    if (!cleaned.botToken || !cleaned.chatId) {
      setFeedback({ type: 'error', message: 'Введите Bot Token и Chat ID' });
      return;
    }

    setBusy(true);
    setFeedback(null);
    saveTelegramConfig(cleaned);
    setTg(cleaned);
    onUpdated();

    const sample: Order = {
      id: 'shn-tg-test',
      orderNumber: '#SF-TEST',
      createdAt: new Date().toISOString(),
      status: 'new',
      items: [
        {
          cartKey: 'roses',
          id: 'dutch-red-freedom',
          name: 'Голландские алые розы Freedom',
          price: 22000,
          category: 'Розы и монобукеты',
          volume: '25 роз',
          quantity: 1,
        },
      ],
      subtotal: 22000,
      discount: 0,
      total: 22000,
      customerName: 'Тест SHYNAR POS',
      customerPhone: SHYNAR_PHONE,
      deliveryMethod: 'delivery',
      paymentMethod: 'kaspi',
      branch: SEMEY_BRANCHES[0].address,
      comment: '📍 Адрес: пр. Шакарима, 15 | 💌 Открытка: «С любовью!»',
    };

    const res = await sendOrderTelegramAlert(sample, cleaned);
    setBusy(false);
    setFeedback(
      res.ok
        ? { type: 'success', message: 'Тестовый заказ успешно отправлен в Telegram!' }
        : { type: 'error', message: res.error || 'Ошибка отправки' }
    );
  };

  const handleSaveTelegram = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned: TelegramConfig = {
      botToken: tg.botToken.trim(),
      chatId: tg.chatId.trim(),
      enabled: Boolean(tg.enabled && tg.botToken.trim() && tg.chatId.trim()),
    };
    saveTelegramConfig(cleaned);
    setTg(cleaned);
    onUpdated();
    setFeedback({
      type: 'success',
      message: cleaned.enabled
        ? 'Telegram-бот подключён!'
        : 'Уведомления в Telegram выключены.',
    });
  };

  const handleSaveSupabase = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sb.url.trim() || !sb.anonKey.trim()) {
      saveSupabaseConfig(null);
      onUpdated();
      setFeedback({
        type: 'success',
        message: 'Используется стандартное облако SHYNAR FLOWERS.',
      });
      return;
    }
    saveSupabaseConfig(sb);
    onUpdated();
    setFeedback({
      type: 'success',
      message: 'Supabase подключён! Заказы синхронизируются между витриной и салонами.',
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />

          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="pointer-events-auto w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-[#1C1415]/10 overflow-hidden max-h-[90vh] flex flex-col"
            >
              {/* Header */}
              <div className="px-6 py-5 bg-[#1C1415] text-white flex items-center justify-between">
                <h3 className="text-lg font-extrabold">Интеграции SHYNAR FLOWERS</h3>
                <button
                  onClick={onClose}
                  aria-label="Закрыть"
                  className="p-2 rounded-xl hover:bg-white/10 text-white/70 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Tabs */}
              <div className="grid grid-cols-2 bg-[#FAF7F5] p-1.5 border-b border-[#1C1415]/8">
                <button
                  type="button"
                  onClick={() => {
                    setTab('telegram');
                    setFeedback(null);
                  }}
                  className={`py-2.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                    tab === 'telegram'
                      ? 'bg-[#9B1115] text-white'
                      : 'text-[#1C1415]/65 hover:text-[#1C1415]'
                  }`}
                >
                  <Bot className="w-4 h-4 text-[#F2C98A]" />
                  Telegram-бот
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTab('cloud');
                    setFeedback(null);
                  }}
                  className={`py-2.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                    tab === 'cloud'
                      ? 'bg-[#9B1115] text-white'
                      : 'text-[#1C1415]/65 hover:text-[#1C1415]'
                  }`}
                >
                  <Database className="w-4 h-4 text-[#F2C98A]" />
                  Облако Supabase
                </button>
              </div>

              {/* Content */}
              <div className="p-6 overflow-y-auto">
                {tab === 'telegram' ? (
                  <form onSubmit={handleSaveTelegram} className="space-y-4">
                    <div className="bg-[#FAF7F5] rounded-2xl p-4 border border-[#1C1415]/8 text-xs text-[#1C1415]/75 space-y-1">
                      <p className="font-extrabold text-[#1C1415]">Дублирование заказов флористам в Telegram:</p>
                      <p>1. Создайте бота в <b>@BotFather</b> (<code>/newbot</code>) и вставьте токен.</p>
                      <p>2. Напишите боту <code>/start</code> и нажмите <b>«Найти Chat ID»</b>.</p>
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold uppercase tracking-wider text-[#1C1415]/65 mb-1.5">
                        Bot Token
                      </label>
                      <input
                        type="text"
                        value={tg.botToken}
                        onChange={(e) => setTg((p) => ({ ...p, botToken: e.target.value }))}
                        placeholder="1234567890:AAH..."
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF7F5] border border-[#1C1415]/12 text-sm font-mono focus:outline-none focus:border-[#9B1115] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold uppercase tracking-wider text-[#1C1415]/65 mb-1.5">
                        Chat ID
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={tg.chatId}
                          onChange={(e) => setTg((p) => ({ ...p, chatId: e.target.value }))}
                          placeholder="512345678"
                          className="flex-1 px-4 py-3 rounded-xl bg-[#FAF7F5] border border-[#1C1415]/12 text-sm font-mono focus:outline-none focus:border-[#9B1115] focus:bg-white"
                        />
                        <button
                          type="button"
                          disabled={busy}
                          onClick={handleDetectChat}
                          className="px-4 py-3 rounded-xl bg-[#1C1415] text-white text-xs font-bold hover:bg-[#9B1115] flex items-center gap-1.5 shrink-0 cursor-pointer"
                        >
                          <Search className="w-3.5 h-3.5 text-[#F2C98A]" />
                          Найти Chat ID
                        </button>
                      </div>
                    </div>

                    <label className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FAF7F5] border border-[#1C1415]/8 cursor-pointer">
                      <span className="text-xs font-bold text-[#1C1415]">
                        Отправлять новые букеты в Telegram
                      </span>
                      <input
                        type="checkbox"
                        checked={tg.enabled}
                        onChange={(e) => setTg((p) => ({ ...p, enabled: e.target.checked }))}
                        className="w-5 h-5 accent-[#9B1115]"
                      />
                    </label>

                    {feedback && (
                      <div
                        className={`p-3.5 rounded-2xl text-xs font-semibold flex items-start gap-2 ${
                          feedback.type === 'success'
                            ? 'bg-emerald-50 text-emerald-800'
                            : 'bg-red-50 text-red-700'
                        }`}
                      >
                        {feedback.type === 'success' ? (
                          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                        ) : (
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        )}
                        <span>{feedback.message}</span>
                      </div>
                    )}

                    <div className="flex gap-2 pt-1">
                      <button
                        type="button"
                        disabled={busy}
                        onClick={handleTestTelegram}
                        className="flex-1 py-3 rounded-xl bg-[#FAF7F5] border border-[#1C1415]/15 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5 text-[#9B1115]" />
                        Тест в Telegram
                      </button>
                      <button
                        type="submit"
                        className="flex-1 py-3 rounded-xl bg-[#9B1115] text-white text-xs font-bold hover:bg-[#7A0C10] cursor-pointer"
                      >
                        Сохранить
                      </button>
                    </div>
                  </form>
                ) : (
                  <form onSubmit={handleSaveSupabase} className="space-y-4">
                    <div className="bg-[#FAF7F5] rounded-2xl p-4 border border-[#1C1415]/8 text-xs text-[#1C1415]/75 space-y-1.5 leading-relaxed">
                      <p className="font-extrabold text-[#1C1415]">
                        Облако SHYNAR FLOWERS уже активно:
                      </p>
                      <p>
                        Заказы цветов изолированы префиксом <code>shn-*</code> (<code>#SF-1001</code>) и
                        мгновенно передаются с сайта клиентов на терминалы всех 3 салонов.
                      </p>
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold uppercase tracking-wider text-[#1C1415]/65 mb-1.5">
                        Supabase Project URL
                      </label>
                      <input
                        type="url"
                        value={sb.url}
                        onChange={(e) => setSb((p) => ({ ...p, url: e.target.value }))}
                        placeholder="https://xxxx.supabase.co"
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF7F5] border border-[#1C1415]/12 text-sm font-mono focus:outline-none focus:border-[#9B1115] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold uppercase tracking-wider text-[#1C1415]/65 mb-1.5">
                        Supabase Anon / Publishable Key
                      </label>
                      <input
                        type="text"
                        value={sb.anonKey}
                        onChange={(e) => setSb((p) => ({ ...p, anonKey: e.target.value }))}
                        placeholder="sb_publishable_..."
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF7F5] border border-[#1C1415]/12 text-sm font-mono focus:outline-none focus:border-[#9B1115] focus:bg-white"
                      />
                    </div>

                    {feedback && (
                      <div className="p-3.5 rounded-2xl text-xs font-semibold bg-emerald-50 text-emerald-800 flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{feedback.message}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-xl bg-[#9B1115] text-white text-xs sm:text-sm font-bold hover:bg-[#7A0C10] cursor-pointer"
                    >
                      Сохранить подключение Supabase
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};
