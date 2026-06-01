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