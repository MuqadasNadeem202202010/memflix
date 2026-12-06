// Change your friend's name here
export const friend = { name: "Diva", avatar: "/photos/cover.jpeg" };

export const featured = {
  title: "Almost 4 Years of Us 💕",
  desc: "Three hearts, one beautiful story. Almost 4 years of laughing, crying and growing up together. Press play and relive it all. 🎬✨",
  img: "/photos/cover.jpeg",
};

const photos = [
  ["Our Little Trio 💕", "Three hearts, one story. Almost 4 years of laughing, crying and growing up together, and I would choose you both again every single time. 🥹✨"],
  ["Golden Moments ✨", "Some moments are so beautiful they turn golden in your memory. Every single one of them has you two in it. 🌅💛"],
  ["Our Memory Wall 🖼️", "If I could frame every moment with you two, the whole world would become one big gallery of love. 💖"],
  ["Besties Forever 👯‍♀️", "Friends come and go, but you two became my family. Almost 4 years and still counting! 🫶"],
  ["Pretty Days 🌸", "The days were not always perfect, but with you Labubu they were always beautiful. 🌷"],
  ["Memory Lane 🛤️", "Walking back down memory lane, every turn ends with a smile, because of us. 🥰"],
  ["Pure Happiness 😊", "This is what happiness looks like: the three of us, together, being completely ourselves. 💫"],
].map(([title, desc], i) => ({ id: `p${i + 1}`, title, desc, img: `/photos/p${i + 1}.jpeg` }));

const videos = [
  ["Crazy Moments, Part 1 🤪", "Our craziness has no limit, and honestly I love it! The silly side of us is my favourite side. 😂💕"],
  ["Crazy Moments, Part 2 😜", "Part 2, because one round of madness is never enough with you two! 🎉"],
  ["Dance & Fun 💃", "No music, no steps, no rules. Just three best friends having the time of our lives. 🎶"],
  ["Besties Reel 🎬", "If our friendship was a movie, this would be the trailer, and the best part is still to come. 🍿❤️"],
  ["Unforgettable Day 🌟", "Some days stay in your heart forever. This one is saved in the never-forget folder. 💾💗"],
  ["Laughter Therapy 😂", "Laughing until our stomachs hurt. The best therapy in the world is you two. 🤣💖"],
  ["The Final Cut 🎞️", "Almost 4 years down, a lifetime to go. Thank you for being the best part of my story. Forever yours, always. 🥹💞"],
].map(([title, desc], i) => ({ id: `v${i + 1}`, title, desc, video: `/photos/v${i + 1}.mp4` }));

export const rows = [
  { title: "Popular on Memflix", items: photos },
  { title: "Trending Now", items: videos },
];