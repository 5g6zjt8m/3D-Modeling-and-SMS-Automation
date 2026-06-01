# 3D Modeling and SMS Automation

This project details my workflow for creating a custom trinket with a digitally interactive element.

## Table of Contents

- [Context](#context)
- [Creating the Trinket](#creating-the-trinket)
  - [Logo](#logo)
  - [Scaling](#scaling)
  - [Modeling](#modeling)
    - [Model Design](#model-design)
    - [Model Creation](#model-creation)
  - [Printing](#printing)
    - [Identifying common failures](#identifying-common-failures)
  - [Assembly](#assembly)
- [SMS Automation](#sms-automation)
  - [Limitations that must be worked around](#limitations-that-must-be-worked-around)
  - [Architecture](#architecture)
  - [Google Apps Script](#google-apps-script)
  - [Failed ideas](#failed-ideas)
- [Execution and conclusion](#execution-and-conclusion)
  - [Oversights](#oversights)

## Context

A multi-day EDM concert is approaching, hosted by artists Griz and Subtronics. At electronic music events, part of the culture is to trade stickers, hat clips, bracelets, and other trinkets through spontaneous interactions.

A recurring symbol within my event group are hotdogs. With vendors serving hotdogs outside of every venue after concerts, they became symbolic.

This sparked the idea of "Gliztronics".

## Creating the trinket

![fusion360.jpg](/fusion360.png)

### Logo
1. Idea needed to visually portray a Griz and Subtronics collaboration in both text and as a symbol.
2. Combine Subtronics' cyclops logo with a saxophone. Griz known for playing a saxophone in his music and on stage.
3. Combine Subtronics' and Griz' text logos, modifying "Griz" to "Gliz".
4. Attempt to ensure all linework is thick enough to print at a small size, close gaps in lines.
5. Two svg files created as a result. Symbol logo and text logo.

### Scaling
1. Scale svg to a small size
2. Extrude and separate features by one thousandth of a millimeter to prevent the surface becoming flat with no preserved line separation
3. Import into slicer, paint, test print, see if details are legible
4. Rescale in slicer, and reprint until all details are legible and print reliably (each print takes upwards of an hour)

Counterintuitively, printing with the colored portion of the logos as the top surface resulted in flatter and more detailed outcomes. Typically flat multicolored prints want the detailed side to be face down on the plate, but I found the thin lines tended to have bed adhesion issues.

### Modeling

#### Model design

This was a very long process of trial and error. Requirements were:

1. This model involves seven colors. I can only print with four colors at once. Thus, the model must be designed to be split apart and then assembled.
2. Model needs to be as small as possible to preserve filament and time to print. 
3. Small size means fragility. All parts needs to be designed to be as strong as possible.
4. Model needs to be designed with as few mid-print color changes as possible. This massively preserves filament and time
5. Model needs to be designed with as little support material as possible to preserve filament and time.
6. Joining parts require precise clearances. They need to fit together tightly, but not require manual refinement with a dremel.
7. Assembly needs to be simple and efficient, applying epoxy only when necessary.

#### Model creation

TLDR is that this was a long, arduous process. Creating the bodies was not too difficult. Maintaining strength at such a small size was very much so. So many iterations of different methods of joining and different clearance sizes...

Iterations were relatively quick. This portion was testing strength and clearances. Vast majority of the time spent here was designing and redesigning methods to join all of the parts together.

1. Logos needed to be thicker than I originally intended to preserve strength.
2. Hotdog and bun was a bit of a chore to design. Easiest to split into a single quadrant and repeatedly mirror itself back into a fully shape to maintain symmetry.
3. Connecting joints are very fragile. Creating inserts for them to slot into can also compromise the strength of the female piece.

### Printing

Only one batch of parts was ruined. This was due to a strength oversight regarding the thickness of the text logo. I did not discover this until attempting to assemble everything after printing. Not every one broke, but probably about 60% did. This did not appear in the quick fitment/strength testing I did earlier. Redesigned and solved this issue with a better and larger joint interface.

#### Identifying common failures

1. First layer imperfections cause a cascading impact on each following layer. Solved by massively slowing down first layer speed and adding a brim. Brim tuned to be easy to remove but still be effective.
2. Top layer sometimes lacking detail and smoothness. Solved by slowing down top layer speed.
3. Text logo requires support. Tuned support slightly, but still imperfect. Fine as this side is hidden once assembled.
4. Print times very long. Tuned variable layer height for each object to print slightly faster.
5. Filament changes are inefficient. Fit as many duplicate objects onto same plate to maximize efficiency of filament changes.
6. Filament is slightly transparent when thin, brighter colors appear dull against a black prior layer. Adjusted flushing volumes.

### Assembly

I used a bamboo skewer for the epoxy application. The brim on the meat is not tuned perfectly and is a bit of a pain to remove. I used pliers to save my fingers.

1. Remove support from text logo.
2. Remove brim from meat and symbol logo, and eyeballs
3. Prepare epoxy. Put a small drop into eye socket of logo. Insert eyeball with tweezers (should mention this tiny part is also directional and loves to statically adhere itself to everything). Wipe any excess epoxy. Repeat for entire batch.
4. Fit meat into bun (there is an index mark, it is directional due to how the logo fits in)
5. Fit symbol logo into meat (tight fit). Repeat for entire batch.
6. Prepare epoxy. Remove meat and logo assembly from the bun, fill slot with epoxy. Fit the assembly back into the slot. Repeat for entire batch.
7. Prepare epoxy. Fill front text logo slot with epoxy, wiping some along the outside of the bun for an additional bond. Insert text logo. (No need to test fit, clearance is wide).
8. Trim hat clip springs to a shorter length.
9. Heat hat clip spring until red hot, insert into index hole in the bun.
10. Prepare epoxy, apply to the spring and bun interface.

**In total, printing and assembling one batch of trinkets takes about 38 hours of total print time and ~90 minutes of assembly.**

Below is what the trinket looks like assembled, without the clip stuck into the bottom. It is not printed alone like this.

![simulated.png](/simulated.png)

## SMS Automation

There is a Google Voice number embossed on the bottom of each print, instructing to text the word "glizzy". The idea would be that it would auto reply with a quote parodied with some aspect of a hotdog. Example:

`"Yea, though I walk through the valley of the shadow of hunger, I shall fear no condiment, for mustard and relish comfort me." - Psalm 23b, The Psalter of the Grill`

[All quotes here](/quotes.md)

I printed everything prior to setting this part up, or really architecting this at all. This forced my hand at using the Google Voice number already printed.

### Limitations that must be worked around

1. Google Voice strictly prohibits sending automated messages. As an existential issue for the project, I considered designing a replacement footer plate to be glued onto each print with a different phone number. Alas, I prevailed while not breaking this rule.
2. Sending automated text messages is heavily regulated by the FCC (for good reason). You are legally required to complete 10DLC registration to do this, application can take weeks to approve. I had less than a week.
3. Email to SMS services have strict rate limiting and are being phased out as a whole.

So without the ability to send text messages from another number that was not my own, I'd need to use Apple Shortcuts to achieve this. This introduced its own limitations:

1. Automation for this project can only make good use of SMS or email received triggers.
2. Email received trigger only works with Apple's default mail client.
3. Gmail can only be fetched using Apple's client, not pushed. Notifications very delayed.
4. iCloud Mail has very strict and unadjustable junk filtering.

### Architecture

![flow.jpg](/flow.jpg)

### Google Apps Script

**[Script](/GoogleAppsScript.js)**

```
function processMail() {

  Logger.log("START");

  const inboxLabel = GmailApp.getUserLabelByName("tag1");
  const doneLabel = GmailApp.getUserLabelByName("tag2");

  const threads = inboxLabel.getThreads();

  Logger.log("THREAD COUNT: " + threads.length);

  for (const thread of threads) {

    const messages = thread.getMessages();

    let processed = false;

    for (const msg of messages) {

      const from = msg.getFrom();

      const emailMatch = from.match(/<([^>]+)>/);
      const actualEmail = emailMatch ? emailMatch[1] : from;

      const match = actualEmail.match(/^\d+\.(\d+)\./);

      if (!match) continue;

      const phoneNumber = match[1];

      GmailApp.sendEmail(
        'example@icloud.com',
        `certain keywords ${phoneNumber}`,
        `certain keywords ${phoneNumber}`
      );

      Logger.log("SENT: " + phoneNumber);

      processed = true;

      break; // CRITICAL: stop after first valid message
    }

    // CRITICAL: move thread OUT of queue immediately
    if (processed) {
      thread.removeLabel(tag1);
      thread.addLabel(tag2);
    }
  }

  Logger.log("END");
}
```

### Failed ideas

#### Automatically forward Google Voice emails to iCloud inbox

iCloud reads auto forwarded messages as the original sender (as in, not actually forwarded). Erroneously marks all Google Voice emails as junk as each sender is technically different. No way to make iCloud not do this.

#### Port Google Voice number to Twilio, use their service as a single pane of glass for this entire project

10DLC Application takes too long to approve. Also, costs money.

#### Use TextBolt to send SMS without 10DLC registration

No way to port a phone number. Also, costs money.

#### Use email to SMS forwarding service provided by cell provider

Worked for a little bit. While working on Google Apps Script, accidentally looped and rapidly sent a dozen emails to this service. Discovered rate limiting and general unreliability.

#### Use Gmail as Apple Shortcut trigger

Gmail only works by fetch on Apple's mail client. Meaning, delayed updating for emails being received.

#### Send SMS messages via Google Voice using Apple Shortcuts

Why is this a thing if Google *specifically* prohibits sending any automated messages using their service? This actually works, but I absolutely do not want to risk getting my Google account banned.

## Execution and conclusion

![festival](/festival.jpeg)

![totem](/totem.jpg)

I was able to distribute at least 50 of these trinkets to different people. Started by finding people dressed as hotdogs (suprisingly easy), then people dressed as chefs/food, people wearing a combination of red/yellow, and then anyone who looked like they would enjoy a glizzy.

I was also not the only one to come up with "gliztronics". I noticed the Costco totem after waiting in line for several hours and met them in the venue.

### Oversights

1. Poor cellular service at the venue caused some messages to not be delivered. No existing method to retry.
2. Phone number is not easy to notice (somewhat by design - an easter egg), most people do not look at the bottom.
3. A week later, people are still randomly texting the number at all hours of the day as they discover it. Was expected but to a lesser degree (less 5:00am text messages).
