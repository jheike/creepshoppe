// Add your poems to this list. Put the text between the backticks ( ` ).
// Line breaks and blank lines show on the page just as you type them.
const POEMS = [
  { title: "The Midnight Meeting of the Little Ones", author: "", image: "images/elf_2.png", imageAlt: "A wide-eyed elf in a leaf crown sitting beside a red toadstool", text: `The snow lay like ash on the roof and the sill,
The clock had gone quiet, the house had gone still,
When up from the floorboards, all knuckles and shins,
Came thirteen small elves with their needle-thin grins.

They gathered in secret behind the old flue,
With candles of tallow that sputtered burnt blue.
The eldest one rose on a thimble to speak,
His voice like a hinge that had rusted a week.

"Tomorrow is Christmas," he hissed through his teeth,
"There's holly to rot on the funeral wreath.
We've only tonight while the big people doze,
So gather in close, and I'll whisper who goes."

"You, Nettle, will creep to the stockings and sew
The toes tightly shut with the hair of a crow.
And Bristle, go nibble the gingerbread men,
Leave only their heads, looking up from the tin."

"Young Mortimer Moss, with your fingers so small,
Will turn all the portraits to face to the wall.
And Pickle will hide in the box with the bow,
And blink when it's opened, so only one knows."

"The twins will go up where the children are curled,
And hum them a tune from the underside world.
Don't wake them, just leave by the side of each head
A button that's missing from Grandmother's bed."

"And I," said the eldest, and polished his shears,
"Will visit the doll who's been watching for years.
She's kept a long list in her porcelain mind
Of who has been naughty, and who has been kind."

"The naughty, we leave with their coal and their socks.
They're noisy. They bite. And they check all the locks.
But kind little children who sleep without fear..."
He smiled very slowly. "We'll see them each year."

Then, creak, went a stair, and the candles blew out,
And thirteen small shadows went skittering about.
So if, in the morning, your ribbons are tied
In knots you don't know, with a tick from inside,

Don't scold the poor cat, and don't question the mouse.
Just smile, and be pleasant, and don't search the house.
For under the floor, you may hear, if you're near:
"Merry Christmas, my darling. We so like it here."` }
];

(function () {
  const box = document.getElementById("poems");
  const add = (parent, tag, text, cls) => {
    const el = parent.appendChild(document.createElement(tag));
    if (text) el.textContent = text;
    if (cls) el.className = cls;
    return el;
  };
  POEMS.forEach(p => {
    const card = add(box, "article", "", "poem");
    add(card, "h2", p.title);
    add(card, "p", p.text, "verse");
    if (p.author) add(card, "p", p.author, "price");
    if (p.image) {
      const img = add(card, "img", "", "leaner");
      img.src = p.image;
      img.alt = p.imageAlt || "";
    }
  });
  if (!POEMS.length) add(box, "p", "No poems yet. Check back soon.", "center");
})();
