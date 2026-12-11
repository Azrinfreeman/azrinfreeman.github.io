# Builds the 16:9 Jawi Jump card cover from the real gameplay screenshot.
from PIL import Image, ImageDraw, ImageFont

REPO = "D:/UProject/azrinfreeman.github.io"
FONTS = "D:/UnityProject/GeniusJawiModul2Jump/Assets/fonts"
WIDTH, HEIGHT = 1600, 900
BACKGROUND = (36, 50, 74)
GOLD = (255, 186, 36)
GREEN = (46, 204, 90)
WHITE = (255, 255, 255)
DARK = (24, 30, 40)


def title_font(size):
    return ImageFont.truetype(FONTS + "/Arbutus-Regular.ttf", size)


def body_font(size):
    return ImageFont.truetype("C:/Windows/Fonts/seguibl.ttf", size)


canvas = Image.new("RGB", (WIDTH, HEIGHT), BACKGROUND)
shot = Image.open(REPO + "/public/media/posters/jawi-jump-gameplay.webp").convert("RGB")

# Action area only: the two Jawi cards, their pictures, the runner and the audio button.
action = shot.crop((100, 950, 1340, 1690))
action = action.resize((1010, 603), Image.LANCZOS).convert("RGBA")

mask = Image.new("L", action.size, 0)
ImageDraw.Draw(mask).rounded_rectangle((0, 0, action.width - 1, action.height - 1), 36, fill=255)
action.putalpha(mask)

frame = Image.new("RGBA", (action.width + 24, action.height + 24), (0, 0, 0, 0))
ImageDraw.Draw(frame).rounded_rectangle((0, 0, frame.width - 1, frame.height - 1), 46, fill=WHITE)
frame.alpha_composite(action, (12, 12))
frame = frame.rotate(3, resample=Image.BICUBIC, expand=True)
canvas.paste(frame, (538, 110), frame)

draw = ImageDraw.Draw(canvas)
draw.text((70, 170), "JAWI", font=title_font(132), fill=GOLD, stroke_width=7, stroke_fill=DARK)
draw.text((70, 320), "JUMP", font=title_font(132), fill=GREEN, stroke_width=7, stroke_fill=DARK)
draw.text((76, 510), "Hear the word.", font=body_font(52), fill=WHITE)
draw.text((76, 578), "Tap the card.", font=body_font(52), fill=WHITE)
draw.text((76, 646), "Jump!", font=body_font(52), fill=GOLD)

canvas.save(REPO + "/public/media/posters/jawi-jump-cover.webp", "WEBP", quality=90)
