// Imagine a school classroom. Every student gets their own personal notebook and pencil (these are instance items—each student has their own copy).

// On the wall at the front of the room, there is one giant whiteboard (this is static). The whiteboard doesn't belong to any single student—it belongs to the classroom itself, and every student looks at that exact same board.

// In TypeScript, static properties and methods (or a class acting like a static object) belong to the Class blueprint itself, rather than to individual objects created with new.

class classroom{
    static school = "Twills";

    constructor(stdname ){
        this.student = stdname;
    }
    bellrings(){
        console.log(`bellsring for ${classroom.school} ${this.student}`);
    }

}

let peon = new classroom("shahina");
let peon2 = new classroom("Shaheena");
peon.bellrings();
peon2.bellrings();