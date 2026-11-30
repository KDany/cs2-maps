import { Instance, Entities, Console } from "cs_script/point_script";
import * as cs from "cs_script/point_script";

// Constants for handling player setup, weapon stripping and credit display in the 35hp_2 map.
const SETTINGS = {
    itemsToRemove: [
        'weapon_glock',
        'weapon_hkp2000',
        'weapon_usp_silencer',
        'weapon_c4',
    ],
    hudElementID: 'message_hud',
    hudClassname: 'credit',
    hudShowDuration: 8.5,
    isKnifeDroppable: false,
    knifeSlot: cs.CSGearSlot?.KNIFE ?? 2,
};
// Set to keep track of which players have already been shown the credit message.
const creditShownToPlayer = new Set();

// Set the convar to enable or disable knife dropping based on the settings.
Console.SetConvar("mp_drop_knife_enable", SETTINGS.isKnifeDroppable);

/**
 * Strips the specified player of all weapons listed in the settings, leaving only the knife.
 * @param {CSPlayerPawn} player The player whose weapons will be stripped down to the knife.
 * @returns {Promise<void>} A promise that resolves after the player's weapons have been stripped.
 */
async function stripToKnife(player) {
    await Instance.Delay(0.1);

    for (const item of SETTINGS.itemsToRemove) {
        const weapon = player.FindWeapon(item);

        weapon && player.DestroyWeapon(weapon);
    }

    // Put the knife in the player's hand
    const knife = player.FindWeaponBySlot(SETTINGS.knifeSlot);

    knife && player.SwitchToWeapon(knife);
}

/**
 * Shows a credit message to the specified player.
 * @param {CSPlayerPawn} player The player to show the credit message to.
 * @returns {Promise<void>} A promise that resolves after the credit message has been shown.
 */
async function showCredit(player) {
    const playerCtrl = player.GetPlayerController();
    const hud = Entities.FindByName(SETTINGS.hudElementID)[0];

    if (!playerCtrl || !hud) return;

    const slot = playerCtrl.GetPlayerSlot();

    if (creditShownToPlayer.has(slot)) return;

    creditShownToPlayer.add(slot);
    hud.SetHasClassForPlayer(slot, SETTINGS.hudClassname, 'Hidden', false);
    await Instance.Delay(SETTINGS.hudShowDuration);
    hud.SetHasClassForPlayer(slot, SETTINGS.hudClassname, 'Hidden', true);
}

/**
 * Handles the player's reset event by setting their health, armor, and helmet status, stripping them to the knife, and showing the credit message.
 * @param {Object} param0 The event parameter object.
 * @param {CSPlayerPawn} param0.player The player being reset.
 */
Instance.OnPlayerReset(({ player }) => {
    player.SetMaxHealth(35);
    player.SetHealth(35);
    player.SetArmor(100);
    player.SetHasHelmet(false);

    stripToKnife(player);
    showCredit(player);
});

/**
 * Handles the player's disconnect event by removing their slot from the set of players who have been shown the credit message.
 * @param {Object} param0 The event parameter object.
 * @param {number} param0.playerSlot The slot of the player who disconnected.
 */
Instance.OnPlayerDisconnect(({ playerSlot }) => {
    creditShownToPlayer.delete(playerSlot);
});
