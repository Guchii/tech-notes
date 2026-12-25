# Webmeji

Site pet integration uses [webmeji](https://github.com/lars-rooij/webmeji) by Lars de Rooij (Unlicense, see `LICENSE`). The vanilla CSS/JS are vendored, with small tweaks for accessibility, drag cursor, and base-aware sprite paths.

## Character

Current character: **Capoo the Bugcat** shimeji pack (40 frames, 128×128), originally listed on [Cachomon](https://cachomon.com/shimeji.php?g=1&m=0&a=0&t=0&id=423) by FluffyFoxOfFate.

The desktop Shimeji-ee pack ships `actions.xml`/`behaviors.xml`, which webmeji cannot read. `config.js` maps Capoo's frame set onto webmeji's animation slots instead (stand, walk, sit, eat/dance, pet, drag, climb, hang, jump, fall).
