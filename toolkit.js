(function (root) {
  "use strict";
  function splitStory(story, requested) {
    const sentences = String(story).split(/(?<=[।!?！？])\s*|(?<=\.)\s+|\n+/u)
      .map(s => s.trim()).filter(Boolean);
    const count = Math.min(sentences.length, Math.max(1, Math.min(30, Math.floor(Number(requested) || 1))));
    return Array.from({length: count}, (_, i) =>
      sentences.slice(Math.floor(i * sentences.length / count), Math.floor((i + 1) * sentences.length / count)).join(" "));
  }
  function time(ms) {
    const s = Math.floor(ms / 1000);
    return [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map(n => String(n).padStart(2,"0")).join(":") + "," + String(ms % 1000).padStart(3,"0");
  }
  function subtitles(scenes, seconds) {
    if (!scenes.length) return "";
    const ms = Math.max(scenes.length, Math.round(Number(seconds) * 1000) || 1000);
    const weights = scenes.map(x => Math.max(1, x.length));
    const sum = weights.reduce((a,b) => a+b,0);
    const extra = ms-scenes.length;
    let used = 0;
    return scenes.map((s,i) => {
      const start = i + Math.floor(extra*used/sum); used += weights[i];
      const end = i+1+Math.floor(extra*used/sum);
      return (i+1)+"\n"+time(start)+" --> "+time(end)+"\n"+s+"\n";
    }).join("\n");
  }
  function prompts(scenes, character, style, aspect) {
    const angles = ["Wide establishing shot","Medium shot","Three-quarter view","Close-up on expression","Wide tracking shot"];
    const moves = ["Slow push-in","Smooth lateral tracking","Gentle pan","Controlled close-up push-in","Steady pull-back"];
    return scenes.map((s,i) => ({
      number:i+1, scene:s,
      image: [style, aspect+" frame", angles[i%angles.length], "Scene: "+s, character && "Consistent character: "+character, "Natural anatomy; clear visual action; no watermark or text."].filter(Boolean).join(". "),
      video: ["Animate only the actions described in the source scene: "+s, moves[i%moves.length], "Keep character identity, wardrobe and setting consistent with the source image. Natural motion. Ambient sound effects only; no background music."].join(". ")
    }));
  }
  function metadata(title, scenes) {
    return {title: (title.trim() || "नई कहानी")+" | एक अनोखी कहानी",
      caption: (scenes[0] || "").slice(0,160)+"\nपूरी कहानी देखिए और पसंद आए तो फॉलो करें।",
      hashtags:"#HindiKahani #ShortStory #Storytelling #AIAnimation #Reels"};
  }
  const api = {splitStory, subtitles, prompts, metadata};
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.Toolkit = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
