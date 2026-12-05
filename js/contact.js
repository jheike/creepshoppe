// To make the form work, fill in ONE of these.
const FORM_ENDPOINT = ""; // web address from a form service such as Formspree
const SHOP_EMAIL = "";    // or your email: opens the visitor's own email app instead

const form = document.getElementById("contact");
const say = text => document.getElementById("status").textContent = text;
if (new URLSearchParams(location.search).get("topic") === "reading") form.elements.topic.value = "Book a reading";

form.addEventListener("submit", async e => {
  e.preventDefault();
  const data = new FormData(form);
  if (data.get("_gotcha")) return; // filled in only by spam bots

  if (FORM_ENDPOINT) {
    const button = form.querySelector("button");
    button.disabled = true;
    say("Sending...");
    try {
      const reply = await fetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!reply.ok) throw new Error(reply.status);
      form.reset();
      say("Your message has been sent. We will reply by email.");
    } catch (err) {
      say("Your message could not be sent. Please try again later.");
    }
    button.disabled = false;
  } else if (SHOP_EMAIL) {
    const body = data.get("message") + "\n\nFrom: " + data.get("name") + " (" + data.get("email") + ")";
    location.href = "mailto:" + SHOP_EMAIL + "?subject=" + encodeURIComponent(data.get("topic")) + "&body=" + encodeURIComponent(body);
    say("Your email app should open. Press send there to finish.");
  } else {
    say("This form is not connected yet, so your message was not sent.");
  }
});
