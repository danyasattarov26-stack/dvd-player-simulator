let projectile = sprites.createProjectileFromSide(img`
    ................................
    ................................
    ..bbbbbbbbbbbbbbbbbbbbbbbbbbbb..
    ..bffffffffffffffffffffffffffb..
    ..bff333fff3fffffff3ff333ffffb..
    ..bff3ff3fff3fffff3fff3ff3fffb..
    ..bff3fff3ff3fffff3fff3fff3ffb..
    ..bff3fff3fff3fff3ffff3fff3ffb..
    ..bff3fff3fff3fff3ffff3fff3ffb..
    ..bff3fff3ffff3f3fffff3fff3ffb..
    ..bff3ff3fffff3f3fffff3ff3fffb..
    ..bff333fffffff3ffffff333ffffb..
    ..bffffffffffffffffffffffffffb..
    ..bbbbbbbbbbbbbbbbbbbbbbbbbbbb..
    ................................
    ................................
    `, 30, 30)
projectile.setBounceOnWall(true)
