const cursorLabels = ["PHUONG", "BUILD", "DESIGN", "REVIEW", "SHIP"];

const swarm = document.createElement("div");
swarm.setAttribute("aria-hidden", "true");
swarm.className = "swarm-cursors";

cursorLabels.forEach((label) => {
  const cursor = document.createElement("span");
  cursor.className = "swarm-cursor";
  cursor.dataset.label = label;
  swarm.append(cursor);
});

document.body.append(swarm);
