# YT Shorts Collector

## Install
1. Zip extract karo, `chrome://extensions` mein Developer mode ON karo, "Load unpacked" se folder choose karo.
2. YouTube par usi Chrome profile mein login rakho.
3. Extension icon dabao, keywords daalo, Start dabao.

## Links Excel mein
1. Stop dabao, phir **"Excel download karo"** dabao.
2. Sirf shorts ke links ki `.xlsx` file download hoti hai (title, caption, channel nahi). Links clickable hain.
Links panel ke "Collected links" box mein bhi dikhte hain (Copy / .txt download).
Settings ke checkbox ke hisaab se sirf Pasand kiye hue links jate hain; kisi ko Pasand nahi kiya to saare.

## Short usi tab mein chalta hai
Alag window nahi khulti. Jis tab par aap extension chalate ho, pehla short usi tab mein khulta hai, aur aage ke saare shorts bhi wahi tab use karti hai. "Chalao" dabane par wo tab aage aa jata hai; auto-follow mein tab peeche hi rehta hai. Wo tab band kar do to agle short par jo tab khuli hogi wahi use hogi.

## v3.3: kaisi video leni hai, kaisi nahi (yt-shorts-finder ke rules)
Ye sab Settings mein edit ho sakta hai:
- **Official / news / party channels skip**: NDTV, News18, Aaj Tak, PIB, DD News aadi (aur naam aap list me jod sakte ho). `=` se shuru ho (jaise `=channel name`) to poora naam match hona chahiye, warna word match.
- **Speech wali videos skip** (speech, bhashan, mann ki baat, rally, parliament...).
- **Cartoon-style skip** (cartoon, animated, anime, 3d, pixar...). Dhyan: list mein "animation" hai, to title/description mein "ai animation" likha short bhi skip hoga. Chahiye to hata do.
- **Sirf AI awaaz wali skip** (ai voice / dub / cover), jab tak video mein deepfake / lip-sync / Veo / Sora / YouTube ka "altered or synthetic content" label na ho.
- **Kabhi nahi lene wale Shorts** (4 IDs pehle se daale hain, aur add kar sakte ho).
- **Band / down / India mein na chalne wale** pehle se reject hote the.
- deepfake, lip sync, face swap aur YouTube ka synthetic label ab AI ke nishaan maane jaate hain.
- **Priority**: Eating (+5), Saree (+5), Dance/Together (+2). List mein aur Excel mein sabse upar wahi aate hain, list mein tag dikhta hai.
- Har link ke saath **🚫 Channel** button: us channel ki saari links hat jaati hain aur channel block ho jata hai.

## v3.4: subject filter
- **"Ye shabd video mein ZAROOR hone chahiye"** (keywords box ke neeche, optional). Title, tags ya description mein ye shabd na ho to video seedha reject. Khaali chhodo to ye check band.
- Keywords khaali ho tab bhi generic AI searches (ai video, ai animation...) aur AI hashtags chalte hain.
- "ai animation" likha short ab cartoon nahi maana jaata.

## Restart
**Restart** purani list saaf karke naye links dhoondhna shuru karta hai. Jo links pehle mil chuke the wo dobara nahi aate. Pehle apne links Excel mein download kar lo.

## Channel cooldown (naya)
Jis channel se tool ne links liye, us channel se agle **3 din** (Settings mein badal sakte ho, 0 = band) tak naye links nahi liye jayenge. Ye record **Restart** aur "Saari list aur history clear karo" se nahi mitta; sirf "Channel cooldown history clear karo" button se mitta hai. Cooldown pichhle link se gina jata hai. Ab cooldown ek hi run ke andar bhi lagta hai: ek channel se cooldown ke dauran sirf 1 link milta hai. (Cooldown 0 karoge to "Ek channel se max" wala limit chalega.) Cooldown wale videos dobara parkhe jayenge jab cooldown khatam ho.


## Har language ke keywords (naya)
Keywords kisi bhi language mein likho (Hindi, Japanese, Arabic, Russian, Spanish...). Tool unhe sahi se padhta hai, usi language mein search karta hai, aur video ke title/tags mein match karta hai. Settings ka "Har language ke keywords chalao" checkbox dusri languages ke AI shabd (jaise एआई, 人工知能, нейросеть, IA) bhi pehchanta hai. Tool keywords ka translation nahi karta: jo language likhoge, usi language ke videos milenge.


## India check (v2.5)
Tool sirf wahi shorts uthata hai jo India mein sach mein chalte hain (blocked / removed / private / age-gated sab reject). Excel/Copy mein jaane se pehle har link dobara check hota hai; jo ab India mein nahi chalta wo output se hat jata hai. Saved list aur history ko chhua nahi jata.


## v3.0: naye icons + fixes
Fixes: bina-hashtag tags (aivideo, aigenerated...) ab pehchane jaate hain; keywords ke saath AI hashtag pages bhi search hote hain; "channel age unknown to skip" ab default band hai.

