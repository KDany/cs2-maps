import { Console } from "cs_script/point_script";

// Test map only: runs once when the map loads
Console.ServerCommand("sv_cheats 1");
Console.ServerCommand("bot_stop 1");
Console.ServerCommand("give weapon_ak47");
