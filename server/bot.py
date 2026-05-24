# Telergam Admin Bot - Idrok.uz
# Ushbu scriptni alohida serverda (masalan, Railway yoki Render) ishga tushiring.
# Talablar: pip install aiogram pydantic-settings supabase

import asyncio
from aiogram import Bot, Dispatcher, types
from aiogram.filters import Command
from aiogram.types import InlineKeyboardMarkup, InlineKeyboardButton
from supabase import create_client, Client
import os
from datetime import datetime

BOT_TOKEN = os.getenv("TELEGRAM_BOT_TOKEN", "YOUR_BOT_TOKEN")
SUPABASE_URL = os.getenv("SUPABASE_URL", "YOUR_DB_URL")
SUPABASE_KEY = os.getenv("SUPABASE_SERVICE_KEY", "YOUR_SERVICE_KEY")
ADMIN_GROUP_ID = int(os.getenv("ADMIN_GROUP_ID", "-1000000000"))

bot = Bot(token=BOT_TOKEN)
dp = Dispatcher()
supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

# Bu funksiya asosan Webhook orqali (Supabase dan call qilinganda) ishlaydi
# Ammo test uchun command bilan chaqirish
@dp.message(Command("test_order"))
async def send_new_order(message: types.Message):
    # Dummy data
    user_name = "Aziz Karimov"
    course_title = "Dasturlash Asoslari"
    amount = "250,000"
    created_at = datetime.now().strftime("%Y-%m-%d %H:%M")
    order_id = "test_123"

    text = (f"🛒 Yangi xarid!\n"
            f"👤 Foydalanuvchi: {user_name}\n"
            f"📚 Kurs: {course_title}\n"
            f"💰 Summa: {amount} so'm\n"
            f"🕐 Vaqt: {created_at}")

    kb = InlineKeyboardMarkup(inline_keyboard=[
        [InlineKeyboardButton(text="✅ Tasdiqlash", callback_data=f"confirm_{order_id}")],
        [InlineKeyboardButton(text="❌ Rad etish", callback_data=f"reject_{order_id}")]
    ])
    
    # Skrinshot jo'natish mock
    await bot.send_message(chat_id=ADMIN_GROUP_ID, text=text, reply_markup=kb)

@dp.callback_query(lambda c: c.data and c.data.startswith('confirm_'))
async def process_confirm(callback_query: types.CallbackQuery):
    order_id = callback_query.data.split('_')[1]
    
    # Supabase update
    # response = supabase.table('orders').update({'status': 'paid'}).eq('id', order_id).execute()
    # supabase.table('enrollments').insert({'user_id': ..., 'course_id': ...}).execute()
    
    await bot.answer_callback_query(callback_query.id, text="Xarid tasdiqlandi!")
    await bot.edit_message_text(chat_id=callback_query.message.chat.id, message_id=callback_query.message.message_id, text=f"✅ Xarid ({order_id}) tasdiqlandi.")
    # Send message to user
    # await bot.send_message(chat_id=user_tg_id, text="✅ To'lovingiz tasdiqlandi! Darslar ochildi 🎉")

@dp.callback_query(lambda c: c.data and c.data.startswith('reject_'))
async def process_reject(callback_query: types.CallbackQuery):
    order_id = callback_query.data.split('_')[1]
    
    # Supabase update
    # supabase.table('orders').update({'status': 'rejected'}).eq('id', order_id).execute()
    
    await bot.answer_callback_query(callback_query.id, text="Xarid rad etildi!")
    await bot.edit_message_text(chat_id=callback_query.message.chat.id, message_id=callback_query.message.message_id, text=f"❌ Xarid ({order_id}) rad etildi.")

async def main():
    await dp.start_polling(bot)

if __name__ == "__main__":
    asyncio.run(main())
