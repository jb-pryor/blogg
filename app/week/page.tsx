import Link from "next/link";

export default function Home() {
  return (  
      <div className="bg-white font-serif text-black flex justify-center">
        <div className="">
          <Link href="/">Go Back</Link>
          <h1 className="text-8xl pt-10 text-center">12/28/25 - 1/4/26</h1>
          <div className="pr-60 pl-60 pt-15 text-lg">
            <p>Hello everyone. Welcome to my first week of my weekly blog updates. Through these updates I will be talking about my week Monday-Sunday. I might go in different directions during the week. There is no concrete structure to this, I am more doing this to write about what I want to write about doing my best to stay on a consistent schedule of writing every Sunday.</p>
            <br />
            <p>Because this is my first week I guess we could start this weekly blog off with a brief introduction. My name is JB Pryor, I am originally from a small town in the Sierra Foothills of Northern California called Murphys. I am living now in San Diego where I go to Point Loma majoring in Computer Science Software Engineering which is how I got the idea to create this website in the first place as a side project. In addition to working on side projects, I enjoy all things to do with sports or competition, being out in nature, and spending time with friends and family. I have two sisters that I love very much, most of the time and I consider myself a very logic based thinker. </p>
            <br />
            <div className="flex justify-center">
              <img src="/images/puzzleBrain.jpg" className="p-10"/>
            </div>
            <p>Now that you know a little bit about myself I think we can go into a fun icebreaker. I always hated doing these in classes, but I think this could be a good thing to do every week to give a light summary of the week without having to go too far into depth. So I am going to be sharing a high, low, buffalo. A high of the week, low of the week, and a wild event of the week. </p>
            <br />
            <p>This week was a bit of an interesting week. Interesting in a good way. My family and I went up to Oregon early this week to spend NYE with my older sister, and let’s just say I had a lot of fun. Despite the freezing temperatures, the nature I was surrounded by was truly breathtaking. The mountain terrain, river, tree, and the snow was all so amazing. Got to go up to Mount Bachelor. I wish there was a little more snow, but honestly it was super fun anyways. Went out for New Years with my sister, her boyfriend, and his little brother. Went to this underground bar and danced and celebrated the New Year and met their Oregon friends and it was a blast. Something interesting to note is that a lot of the guys were dressed in suits at the bar which I thought was cool and it made me wish I was also rocking a suit. Talking about all that I guess my high of the week was the overall Oregon trip and celebrating New Years up there, and going skiing. </p>
            <div className="flex justify-center">
              <img src="/images/mountain.png" className="p-10" />
            </div>
            <div></div>
            <br />
            <p>Moving on to the low of the week. I guess it would have to be my haircut. I had long luscious hair and after a mix of influences I craved and decided to get a haircut. The influences were my parents being the main voice of influence, also I thought it was time for a change also. I just am getting ready to transition into my professional career stage of life and am going to start applying and interviewing for jobs and I think it would be best to have a professional clean cut. Because of these two things I decided it would be okay for my dad to cut my hair. My dad has cut my hair a lot in the past, but I think this time our visions did not align and he cut my hair way too short. I think he still did an alright job, it's just not what I wanted which made me a little upset. Still a little upset. </p>
            <br />
            <p>The buffalo of the week would probably be starting this blog. It has been an idea of mine for a while and I think the only thing that was needed for me to start it was some initiative. I feel like there are so many easy things in life that I make harder for no reason. Easy things that would make my life better, make me feel better, if I just did them, but for some reasons I make them harder in my head. I build them up to be a hard difficult task so then I procrastinate them and maybe never even do them. I am going to try extra hard this New Year to just do things that I want to right away.</p>
            <br />
            <p>Moving on from that icebreaker, another thing I would like to add to this blog is a word of the week section. Every week I focus on a specific word that I want to familiarize myself with to add it to my vocabulary. I may already have heard of the word or known it slightly, but this is a way to get really familiar with the word and understand its roots. The word of the week this week is elan. </p>
            <div className="flex justify-center">
              <img src="/images/elan.png" className="p-10" />
            </div>
            <br />
            <p>After this week I might go more into depth on these words and all the roots and why I chose this word specifically but for the first week I’ll leave this brief.</p>
            <br />
            <p>Finally I am going to conclude this weekly blog post, with a song of the week. This could be any genre, any type of song that I have been listening to throughout the week. The song may have connected with me in some way or there could be no connection. The song for this week: jar of hearts, by Christina Perri. </p>
            <br />
            <div className="flex justify-center">
              <img src="/images/song.png" className="pb-10" />
            </div>
            <p className="pb-20">Thanks for reading hope to see you next week!</p>
          </div>
        </div>
      </div>
  );
}