import discord
import aiohttp
import os
from dotenv import load_dotenv

load_dotenv()

DISCORD_TOKEN = os.getenv("DISCORD_TOKEN")

API_URL = "http://backend:8000/ask"

intents = discord.Intents.default()
intents.message_content = True
client = discord.Client(intents=intents)

@client.event
async def on_ready():
    print(f'Agent connecté sur Discord sous le nom : {client.user}')
    print('Tape !ask suivi de ta question sur le serveur pour tester.')

@client.event
async def on_message(message):
    if message.author == client.user:
        return

    if message.content.startswith('!ask '):
        question = message.content[5:]
        
        async with message.channel.typing():
            try:
                async with aiohttp.ClientSession() as session:
                    async with session.post(API_URL, json={"question": question}) as response:
                        
                        if response.status == 200:
                            data = await response.json()
                            reponse_ia = data.get("reponse", "Erreur de génération.")
                            
                            reply = f"{reponse_ia}"
                                
                            await message.reply(reply)
                        else:
                            await message.reply(f"Erreur de l'API : statut {response.status}")
                            
            except Exception as e:
                await message.reply("Je n'arrive pas à joindre le serveur")

if DISCORD_TOKEN is None:
    print("Erreur")
else:
    client.run(DISCORD_TOKEN)