export function dialogBoxOpen() {
  const addTask = document.getElementById("addTask");
  const dialogBox = document.getElementById("dialog-box");

  addTask.addEventListener("click", () => {
    dialogBox.showModal();
  });

  const closeDialog = document.getElementById("close");
  closeDialog.addEventListener("click", () => {
    dialogBox.close();
  });
}
