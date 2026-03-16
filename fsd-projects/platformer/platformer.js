$(function () {
  // initialize canvas and context when able to
  canvas = document.getElementById("canvas");
  ctx = canvas.getContext("2d");
  window.addEventListener("load", loadJson);

  function setup() {
    if (firstTimeSetup) {
      halleImage = document.getElementById("player");
      projectileImage = document.getElementById("projectile");
      cannonImage = document.getElementById("cannon");
      $(document).on("keydown", handleKeyDown);
      $(document).on("keyup", handleKeyUp);
      firstTimeSetup = false;
      //start game
      setInterval(main, 1000 / frameRate);
    }

    // Create walls - do not delete or modify this code
    createPlatform(-50, -50, canvas.width + 100, 50); // top wall
    createPlatform(-50, canvas.height - 10, canvas.width + 100, 200, "navy"); // bottom wall
    createPlatform(-50, -50, 50, canvas.height + 500); // left wall
    createPlatform(canvas.width, -50, 50, canvas.height + 100); // right wall

    //////////////////////////////////
    // ONLY CHANGE BELOW THIS POINT //
    //////////////////////////////////

    // TODO 1 - Enable the Grid
    // toggleGrid();

    // TODO 2 - Create Platforms

    createPlatform(1000, 80, 10, 100);
    createPlatform(650, 80, 350, 10);
    createPlatform(650, 450, 100, 50);
    createPlatform(800, 600, 330, 10);
    createPlatform(250, 400, 300, 10);
    createPlatform(400, 300, 800, 10);
    createPlatform(250, 200, 330, 10);
    createPlatform(250, 200, 10, 200);
    createPlatform(750, 200, 10, 110);
    createPlatform(1000, 175, 75, 10);

    // TODO 3 - Create Collectables

    createCollectable("database", 630, 100, 0.5, 1);
    createCollectable("diamond", 850, 150, 0.5, 1);
    createCollectable("grace", 970, 750, 0.5, 1);
    createCollectable("kennedi", 450, 600, 0.5, 1);
    createCollectable("max", 300, 300, 0.5, 1);
    createCollectable("steve", 800, 900, 0.5, 1);
    createCollectable("max", 1050, 20, 0.5, 1);

    // TODO 4 - Create Cannons

    createCannon("right", 450, 2000);
    createCannon("bottom", 50, 500);
    createCannon("left", 100, 2000);

    //////////////////////////////////
    // ONLY CHANGE ABOVE THIS POINT //
    //////////////////////////////////
  }

  registerSetup(setup);
});
