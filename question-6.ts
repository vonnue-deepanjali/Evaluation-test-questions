function displayNotifications(notifications: string[]): void {
  let index = 0;

  const showNextMessage = () => {
    if (index >= notifications.length) return;

    const message = notifications[index];
    if (typeof message === "string" && message.trim() !== "") {
      console.log(message); 
    }

    index++;
    setTimeout(showNextMessage, 2000); 
  };

  showNextMessage();
}

const notifications = ["Welcome!", "Profile updated", "New message received"];
displayNotifications(notifications);
