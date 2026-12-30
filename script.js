const arts=[
    {img:"starry.png", title: "The Starry Night", info: "Inner vs. Outer Worlds. Rather than painting a literal night sky, Van Gogh blended the view outside his barred window at Saint-Paul-de-Mausole with memory and imagination—projecting his restless spiritual yearning and emotional turbulence directly onto the heavens."},
    {img:"thinking.png", title: "Thinking Statue", info: "Originally conceived to sit atop The Gates of Hell looking down at human suffering, the figure's tense muscles show that deep reflection is an active, full-body struggle rather than passive daydreaming."},
    {img:"machine.png", title: " Can't Help Myself", info: " by Chinese contemporary artists Sun Yuan and Peng Yu, a famous kinetic installation featuring a giant industrial robotic arm enclosed inside a clear glass chamber, programmed to endlessly sweep a pool of thick, blood-red liquid back toward itself. The work is a metaphor for the human condition, exploring themes of desire, obsession, and the struggle for control."},
    {img:"pile.png", title: "'Untitled'", info: "(Portrait of Ross in L.A.)A 175-pound pile of colorful wrapped candies sits in a gallery corner, matching the ideal healthy body weight of the artist's partner, Ross Laycock, who died of AIDS-related complications. Visitors are invited to take and eat a piece—slowly diminishing the pile as a poignant, participatory meditation on love, grief, and how memory lives on through others."},
    {img:"banksy.png", title: "Girl with Balloon", info: " A young girl reaches toward—or lets go of—a red heart-shaped balloon beside the words 'There is always hope,' inviting personal reflection on innocence, loss, and holding on. In 2018, a framed canvas version famously self-shredded live at a Sotheby's auction right after selling, questioning how we attach monetary value to art."},
    {img:"wave.png", title: "The Great Wave", info: "While the massive, claw-like wave threatens the fragile boats in the foreground, Mount Fuji sits completely unmoved and tiny in the background. The contrast invites a quiet reflection on human vulnerability measured against eternal stillness."},
];
for (const art of arts)
{
    const card=document.createElement("article");
    card.className="card";
    card.innerHTML=`<div class="frame"></div>
        <p class="pill"></p>
        <button class="more">More</button>`;
        card.querySelector(".frame").style.backgroundImage=`url("${art.img}")`;
        card.querySelector(".pill").textContent=art.title;
        card.querySelector(".more").onclick = () => {
                        document.getElementById("p-title").textContent=art.title;
                        document.getElementById("p-info").textContent=art.info;
                        document.getElementById("popup").showModal();
};
document.getElementById("gallery").append(card);
}