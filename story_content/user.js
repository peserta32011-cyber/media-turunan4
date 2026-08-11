window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
var getKeyDown = player.getKeyDown;
var keydown = player.keydown;
var keyup = player.keyup;
window.Script1 = function()
{
  const player = GetPlayer();

const nama = player.GetVar("vNama");
const kelas = player.GetVar("vKelas");

const data = {
  nama: nama,
  kelas: kelas,
  aktivitas: "START",
  status: "Mulai",
  skor: ""
};

fetch("https://script.google.com/macros/s/AKfycbxqKvqDetihM6C3aJfut1vfdWlPdIduot7lfgvpv3U/exec", {
  method: "POST",
  mode: "no-cors",
  body: JSON.stringify(data)
});
}

};
