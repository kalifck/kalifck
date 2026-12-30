/*
  Misha, the workshop cat. 45 x 35 x 3.4 mm at the defaults.
  Print as drawn, flat back down. No supports. At 0.2 mm layers,
  swap from black to coral after layer 14 for the collar and whiskers.
  The loop is part of the tail. Thread the ring from its upper edge.
*/

// All dimensions in mm.
pixel = 1.25;         // [1:0.05:2]
base = 2.8;           // [2:0.2:5]
relief = 0.6;         // [0:0.2:1.2]
ring_diameter = 5.4;  // [3:0.1:7]
corner = 0.30;        // [0:0.05:0.4]

// Keep at least 2 mm of material around the split ring.
assert(4.2 * pixel - ring_diameter / 2 >= 2,
       "The loop is too thin. Increase pixel or reduce ring_diameter.");

// The sprite uses pixel coordinates, from the top left.
module sprite() {
    translate([-18*pixel, 14*pixel]) scale([pixel, -pixel]) children();
}

// Soften exposed corners without losing the steps in the silhouette.
module soften() {
    if (corner > 0)
        offset(r=corner, $fn=16) offset(delta=-corner) children();
    else children();
}

module cat() {
    polygon([
        // Left ear, forehead, right ear
        [2,8], [2,1], [3,1], [3,0], [5,0], [5,1], [6,1], [6,2],
        [7,2], [7,3], [8,3], [8,4], [16,4], [16,3], [17,3], [17,2],
        [18,2], [18,1], [19,1], [19,0], [21,0], [21,1], [22,1], [22,8],
        // Cheek and shoulder
        [23,8], [23,10], [24,10], [24,14], [23,14], [23,15], [22,15],
        [22,16], [20,16], [20,17], [17,17], [17,18], [18,18], [18,20],
        [19,20], [19,22], [20,22], [20,24],
        // Tail curls back on itself to take the split ring
        [23,24], [23,23], [25,23], [25,22], [26,22], [26,21], [27,21],
        [27,20], [28,20], [28,16], [27,16], [27,15],
        [26,15], [26,14], [25,14], [25,10], [26,10], [26,9], [27,9],
        [27,8], [28,8], [28,7], [32,7], [32,8], [33,8], [33,9], [34,9],
        [34,10], [35,10], [35,12], [36,12], [36,18], [35,18], [35,21],
        [34,21], [34,23], [33,23], [33,24], [32,24], [32,25], [31,25],
        [31,26], [29,26], [29,27], [27,27], [27,28],
        // Paws, shoulder, cheek
        [16,28], [16,23], [15,23], [15,28], [12.5,28], [12.5,25.5],
        [11.5,25.5], [11.5,28], [9,28], [9,23], [8,23], [8,28],
        [4,28], [4,27], [3,27], [3,24], [4,24], [4,22], [5,22],
        [5,20], [6,20], [6,18], [7,18], [7,17], [4,17], [4,16],
        [2,16], [2,15], [1,15], [1,14], [0,14], [0,10], [1,10], [1,8]
    ]);
}

module cutouts() {
    // Matching glints on the left edge of both eyes
    for (x = [4.5, 15.5])
        translate([x,8.5]) polygon([
            [1,0], [3,0], [3,1], [4,1], [4,3.5],
            [3,3.5], [3,4.5], [1,4.5], [1,3.5], [0,3.5], [0,2], [1,2]
        ]);
    polygon([
        [10.5,12.5], [13.5,12.5], [13.5,13.5], [12.5,13.5],
        [12.5,14.5], [11.5,14.5], [11.5,13.5], [10.5,13.5]
    ]);
    translate([30,12]) circle(d=ring_diameter/pixel, $fn=80);
}

module accents() {
    for (p = [[1.25,11.5], [2.5,13.5], [20.75,11.5], [19.5,13.5]])
        translate(p) square([2,1]);
    polygon([
        [7,17], [17,17], [17,19], [13.5,19], [13.5,20], [12.5,20],
        [12.5,21], [11.5,21], [11.5,20], [10.5,20], [10.5,19], [7,19]
    ]);
}

color("#191636") linear_extrude(base)
    difference() {
        soften() sprite() cat();
        sprite() cutouts();
    }

if (relief > 0)
    color("#ed6858") translate([0,0,base])
        linear_extrude(relief) soften() sprite() accents();
