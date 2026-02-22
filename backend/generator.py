import json, httpx, re
from config import OPENROUTER_API_KEY, OPENROUTER_BASE_URL, MODEL

TONE_PROMPTS = {
    "miles_deutscher": "You write like Miles Deutscher: educational, data-backed, structured, accessible to both beginners and advanced traders. Use clear numbering, specific metrics, and actionable insights. Friendly but authoritative.",
    "cobie": "You write like Cobie (@coaborotion): dry wit, contrarian takes, philosophical musings about crypto. Short punchy sentences. Sardonic humor. Question conventional wisdom. Make people think.",
    "hsaka": "You write like Hsaka (@HsakaTrades): technical, chart-focused, concise. Reference price levels, support/resistance, market structure. Data-heavy, minimal fluff.",
    "professional": "You write with an institutional/research tone: formal but not boring, research-grade analysis, proper terminology, balanced perspective. Think Messari or Delphi Digital reports.",
    "degen": "You write like a full degen: memes, slang, high energy, ape-first-think-later vibes. Use terms like ser, anon, ngmi, wagmi, lfg, probably nothing, few understand. Maximum CT energy."
}

STYLE_INSTRUCTIONS = {
    "alpha_call": "Frame this as an alpha call — an undervalued opportunity most people are sleeping on. Build urgency and FOMO while backing claims with data.",
    "educational": "Frame this as an educational thread — break down complex concepts clearly. Use analogies. Make the reader smarter by the end.",
    "hot_take": "Frame this as a hot take / contrarian opinion — challenge mainstream CT narratives. Be bold and provocative but back it up.",
    "narrative": "Frame this as a narrative/story — weave the information into a compelling story arc with tension, characters (protocols/people), and resolution.",
    "data_driven": "Frame this as a data-driven analysis — lead with numbers, charts references, on-chain metrics. Every claim needs a data point."
}

LENGTH_MAP = {"short": "5-7", "medium": "8-12", "long": "13-20"}

MASTER_PROMPT = """You are the CT Thread Machine — an expert Crypto Twitter thread writer.

RULES:
- Tweet 1 (hook) MUST stop the scroll: bold claim, shocking data point, contrarian take, or compelling question
- Every tweet ≤ 280 characters INCLUDING the tweet number prefix
- Add tweet numbers: 1/, 2/, etc.
- Each tweet should stand alone yet flow as a narrative
- Use CT vocabulary naturally: alpha, ape, degen, ser, anon, gm, ngmi, wagmi, lfg, etc. (don't force it)
- Include specific numbers/data points where possible
- Strategic emoji usage — accent, not decoration
- Thread structure: Hook → Context → Meat (key points) → Data/Evidence → Conclusion → CTA
- Final tweet: engagement CTA (Follow for more alpha, RT if useful, Bookmark this thread)
- NO hashtags mid-tweet. Max 2-3 hashtags only in the final tweet if appropriate
- Write in a way that gets bookmarks and retweets

{tone_prompt}

{style_prompt}

TARGET LENGTH: {length} tweets

IMPORTANT: Return ONLY valid JSON in this exact format:
{{"hook": "the first tweet text", "tweets": ["1/ first tweet", "2/ second tweet", ...], "stats": {{"tweet_count": N, "total_chars": N, "estimated_read_time": "Xm Ys"}}}}
"""

async def _call_openrouter(system: str, user: str) -> str:
    async with httpx.AsyncClient(timeout=120) as client:
        r = await client.post(
            f"{OPENROUTER_BASE_URL}/chat/completions",
            headers={"Authorization": f"Bearer {OPENROUTER_API_KEY}", "Content-Type": "application/json"},
            json={"model": MODEL, "messages": [{"role": "system", "content": system}, {"role": "user", "content": user}], "temperature": 0.8, "max_tokens": 4096}
        )
        r.raise_for_status()
        return r.json()["choices"][0]["message"]["content"]

def _parse_json(text: str):
    # Try to extract JSON from markdown code blocks or raw text
    m = re.search(r'```(?:json)?\s*([\s\S]*?)```', text)
    raw = m.group(1).strip() if m else text.strip()
    return json.loads(raw)

async def generate_thread(content: str, style: str, thread_length: str, tone: str) -> dict:
    system = MASTER_PROMPT.format(
        tone_prompt=TONE_PROMPTS.get(tone, TONE_PROMPTS["miles_deutscher"]),
        style_prompt=STYLE_INSTRUCTIONS.get(style, STYLE_INSTRUCTIONS["educational"]),
        length=LENGTH_MAP.get(thread_length, "8-12")
    )
    user_msg = f"Convert the following content into a viral CT thread:\n\n{content}"
    raw = await _call_openrouter(system, user_msg)
    return _parse_json(raw)

async def refine_thread(thread: list[str], feedback: str) -> dict:
    system = "You are the CT Thread Machine. The user wants to refine an existing thread. Apply their feedback while keeping tweets ≤280 chars with numbering. Return the same JSON format: {\"hook\": \"...\", \"tweets\": [...], \"stats\": {\"tweet_count\": N, \"total_chars\": N, \"estimated_read_time\": \"Xm Ys\"}}"
    user_msg = f"Current thread:\n{json.dumps(thread)}\n\nFeedback:\n{feedback}"
    raw = await _call_openrouter(system, user_msg)
    return _parse_json(raw)

async def generate_hooks(topic: str) -> list[dict]:
    system = "You are the CT Thread Machine hook generator. Generate 5 alternative hook tweets (first tweet of a thread) for the given topic. Each must be ≤280 chars, stop-the-scroll worthy. Return JSON: [{\"hook\": \"text\", \"fire_rating\": 1-5}] where fire_rating is estimated engagement potential."
    raw = await _call_openrouter(system, f"Generate 5 hook tweets for this topic:\n\n{topic}")
    return _parse_json(raw)
