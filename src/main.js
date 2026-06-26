import Phaser from 'phaser';
import './style.css';

const GAME_WIDTH = 1600;
const GAME_HEIGHT = 900;
const LEVEL_WIDTH = 16800;
const GROUND_Y = 780;
const START_X = 260;
const GOAL_X = 15700;
const FINAL_ZONE_X = 14500;

const CJR_DARK = 0x001830;
const CJR_BLUE = 0x002f67;
const CJR_MID = 0x055aa3;
const CJR_LIGHT = 0x14a6e8;
const CJR_CYAN = 0x42d8ff;
const SKY = 0x93ddff;
const GROUND = 0xf1e3cc;
const GRASS = 0x4a8d42;

const ASSET_BASE = `${import.meta.env.BASE_URL}assets/`;

const RUN_FRAMES = ['run_01', 'run_02', 'run_03', 'run_04', 'run_05', 'run_06'];
const JUMP_FRAMES = [
  'jump_01',
  'jump_02',
  'jump_03',
  'jump_04',
  'jump_05',
  'jump_06',
  'jump_07',
  'jump_08',
  'jump_09',
  'jump_10',
  'jump_11'
];

function crispText(textObject, resolution = 2) {
  if (textObject.setResolution) textObject.setResolution(resolution);
  return textObject;
}

function roundedButton(scene, x, y, w, h, label, onClick) {
  const group = scene.add.container(x, y).setDepth(1000);
  const bg = scene.add.graphics();
  const draw = (hover = false) => {
    bg.clear();
    bg.lineStyle(4, hover ? CJR_CYAN : 0xffffff, 0.95);
    bg.fillStyle(hover ? 0x064a9b : CJR_BLUE, 0.98);
    bg.fillRoundedRect(-w / 2, -h / 2, w, h, 18);
    bg.fillStyle(CJR_CYAN, hover ? 0.95 : 0.8);
    bg.fillTriangle(-w / 2 + 42, -15, -w / 2 + 42, 15, -w / 2 + 68, 0);
  };
  draw(false);

  const text = crispText(
    scene.add.text(22, 0, label, {
      fontFamily: 'Arial, sans-serif',
      fontSize: '34px',
      fontStyle: '700',
      color: '#ffffff'
    })
  ).setOrigin(0.5);

  const hit = scene.add.zone(0, 0, w, h).setInteractive({ useHandCursor: true });
  group.add([bg, text, hit]);

  hit.on('pointerover', () => {
    draw(true);
    scene.tweens.add({ targets: group, scale: 1.025, duration: 120, ease: 'Sine.easeOut' });
  });
  hit.on('pointerout', () => {
    draw(false);
    scene.tweens.add({ targets: group, scale: 1, duration: 120, ease: 'Sine.easeOut' });
  });
  hit.on('pointerdown', onClick);

  return group;
}

class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene');
  }

  preload() {
    this.cameras.main.setBackgroundColor('#001830');

    const progressBox = this.add.graphics();
    const progressBar = this.add.graphics();
    progressBox.fillStyle(0x002f67, 0.95);
    progressBox.fillRoundedRect(GAME_WIDTH / 2 - 260, GAME_HEIGHT / 2 - 18, 520, 36, 10);

    const loadingText = crispText(
      this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2 - 70, 'carregando corrida...', {
        fontFamily: 'Arial, sans-serif',
        fontSize: '28px',
        color: '#ffffff'
      })
    ).setOrigin(0.5);

    this.load.on('progress', (value) => {
      progressBar.clear();
      progressBar.fillStyle(CJR_CYAN, 1);
      progressBar.fillRoundedRect(GAME_WIDTH / 2 - 250, GAME_HEIGHT / 2 - 8, 500 * value, 16, 8);
    });

    this.load.on('complete', () => {
      progressBar.destroy();
      progressBox.destroy();
      loadingText.destroy();
    });

    this.load.image('menu_bg', `${ASSET_BASE}ui/menu_hd.png`);

    RUN_FRAMES.forEach((key) => {
      this.load.image(key, `${ASSET_BASE}character/${key}.png`);
    });
    this.load.image('stand', `${ASSET_BASE}character/stand.png`);
    JUMP_FRAMES.forEach((key) => {
      this.load.image(key, `${ASSET_BASE}character/${key}.png`);
    });

    this.load.image('ingresso', `${ASSET_BASE}items/ingresso_sabado_junior.png`);
    this.load.image('manual', `${ASSET_BASE}items/manual_congressista.png`);
    this.load.image('agua', `${ASSET_BASE}items/agua.png`);
    this.load.image('cracha', `${ASSET_BASE}items/cracha.png`);
    this.load.image('focatia', `${ASSET_BASE}items/focatia.png`);
  }

  create() {
    this.textures.getTextureKeys().forEach((key) => {
      const texture = this.textures.get(key);
      if (texture?.setFilter) texture.setFilter(Phaser.Textures.FilterMode.LINEAR);
    });
    this.scene.start('MenuScene');
  }
}

class MenuScene extends Phaser.Scene {
  constructor() {
    super('MenuScene');
  }

  create() {
    this.cameras.main.fadeIn(450, 0, 24, 48);

    this.add.image(0, 0, 'menu_bg').setOrigin(0).setDisplaySize(GAME_WIDTH, GAME_HEIGHT);

    const shade = this.add.graphics().setDepth(20);
    shade.fillStyle(0x001830, 0.18);
    shade.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    const titlePanel = this.add.graphics().setDepth(25);
    titlePanel.fillStyle(CJR_DARK, 0.78);
    titlePanel.fillRoundedRect(GAME_WIDTH / 2 - 495, 86, 990, 118, 20);
    titlePanel.lineStyle(3, CJR_LIGHT, 0.7);
    titlePanel.strokeRoundedRect(GAME_WIDTH / 2 - 495, 86, 990, 118, 20);

    crispText(
      this.add.text(GAME_WIDTH / 2, 145, 'CJR: Rumo ao Sábado Junior', {
        fontFamily: 'Arial, sans-serif',
        fontSize: '56px',
        fontStyle: '800',
        color: '#ffffff'
      }).setDepth(30)
    ).setOrigin(0.5);

    const subtitle = crispText(
      this.add.text(GAME_WIDTH / 2, 215, 'pegue os itens e chegue na entrada a tempo', {
        fontFamily: 'Arial, sans-serif',
        fontSize: '25px',
        color: '#d9f6ff'
      }).setDepth(30)
    ).setOrigin(0.5);
    subtitle.setAlpha(0.95);

    const button = roundedButton(this, GAME_WIDTH / 2, 520, 580, 92, 'vamos logo, tá chegando', () => {
      this.cameras.main.fadeOut(360, 0, 24, 48);
      this.time.delayedCall(360, () => this.scene.start('GameScene'));
    });

    this.tweens.add({
      targets: button,
      y: 526,
      duration: 1050,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    crispText(
      this.add.text(GAME_WIDTH / 2, 830, 'controles: espaço / ↑ / W para pular · D/→ para acelerar · R para reiniciar', {
        fontFamily: 'Arial, sans-serif',
        fontSize: '23px',
        color: '#ffffff'
      }).setDepth(30)
    ).setOrigin(0.5).setAlpha(0.95);

    this.input.keyboard.once('keydown-SPACE', () => button.list[2].emit('pointerdown'));
    this.input.keyboard.once('keydown-ENTER', () => button.list[2].emit('pointerdown'));
  }
}

class GameScene extends Phaser.Scene {
  constructor() {
    super('GameScene');
  }

  create() {
    this.cameras.main.fadeIn(350, 0, 24, 48);
    this.cameras.main.setBounds(0, 0, LEVEL_WIDTH, GAME_HEIGHT);

    this.collected = 0;
    this.totalItems = 5;
    this.isWon = false;
    this.waitAtDoor = false;
    this.lastMessageAt = 0;
    this.jumpWasDown = false;

    this.drawWorld();
    this.createGoal();
    this.createItems();
    this.createPlayer();
    this.createHud();
    this.createControls();

    this.showMessage('Pegue todos os itens antes da entrada do Sábado Junior!');
  }

  createControls() {
    this.cursors = this.input.keyboard.createCursorKeys();
    this.keys = this.input.keyboard.addKeys({
      W: Phaser.Input.Keyboard.KeyCodes.W,
      D: Phaser.Input.Keyboard.KeyCodes.D,
      R: Phaser.Input.Keyboard.KeyCodes.R,
      SPACE: Phaser.Input.Keyboard.KeyCodes.SPACE
    });

    this.input.on('pointerdown', (pointer) => {
      if (!this.isWon && pointer.y > 120) this.requestJump();
    });
  }

  createPlayer() {
    this.anims.create({
      key: 'run',
      frames: RUN_FRAMES.map((key) => ({ key })),
      frameRate: 12,
      repeat: -1
    });

    this.player = {
      x: START_X,
      y: GROUND_Y,
      vy: 0,
      onGround: true,
      speed: 430,
      facing: 1
    };

    this.playerVisual = this.add.sprite(this.player.x, this.player.y, 'stand')
      .setOrigin(0.5, 1)
      .setDepth(20)
      .play('run');
    this.setSpriteHeight(this.playerVisual, 270);
  }

  createHud() {
    this.hudPanel = this.add.graphics().setScrollFactor(0).setDepth(2000);
    this.hudPanel.fillStyle(CJR_DARK, 0.88);
    this.hudPanel.fillRoundedRect(28, 24, 360, 64, 16);
    this.hudPanel.lineStyle(2, CJR_LIGHT, 0.7);
    this.hudPanel.strokeRoundedRect(28, 24, 360, 64, 16);

    this.hudText = crispText(
      this.add.text(54, 55, '0/5 itens recolhidos', {
        fontFamily: 'Arial, sans-serif',
        fontSize: '29px',
        fontStyle: '700',
        color: '#ffffff'
      }).setScrollFactor(0).setDepth(2001)
    ).setOrigin(0, 0.5);

    this.messageText = crispText(
      this.add.text(GAME_WIDTH / 2, 116, '', {
        fontFamily: 'Arial, sans-serif',
        fontSize: '28px',
        fontStyle: '700',
        color: '#ffffff',
        align: 'center'
      }).setScrollFactor(0).setDepth(2001)
    ).setOrigin(0.5).setAlpha(0);

    this.helpText = crispText(
      this.add.text(GAME_WIDTH - 34, 42, 'pule: espaço/↑/W  •  acelere: D/→  •  reiniciar: R', {
        fontFamily: 'Arial, sans-serif',
        fontSize: '20px',
        color: '#e7fbff'
      }).setScrollFactor(0).setDepth(2001)
    ).setOrigin(1, 0).setAlpha(0.92);
  }

  createItems() {
    // Itens sem círculo e sem título no mapa. A área de coleta é propositalmente
    // menor que a imagem para obrigar o jogador a acertar melhor o pulo.
    const itemData = [
      { key: 'ingresso', label: 'Ingresso do Sábado Junior', x: 2300, y: GROUND_Y - 395, h: 126, floating: true, catchW: 44, catchH: 58 },
      { key: 'manual', label: 'Manual do Congressista', x: 5200, y: GROUND_Y - 402, h: 126, floating: true, catchW: 58, catchH: 62 },
      { key: 'agua', label: 'Água', x: 8150, y: GROUND_Y - 368, h: 112, floating: true, catchW: 36, catchH: 56 },
      { key: 'cracha', label: 'Crachá', x: 11150, y: GROUND_Y - 410, h: 148, floating: true, catchW: 64, catchH: 68 },
      { key: 'focatia', label: 'Focatia', x: 13450, y: GROUND_Y - 6, h: 158, floating: false, catchW: 110, catchH: 78 }
    ];

    this.items = itemData.map((data, index) => {
      const sprite = this.add.image(data.x, data.y, data.key).setDepth(11);
      if (data.floating) sprite.setOrigin(0.5);
      else sprite.setOrigin(0.5, 1);
      this.setSpriteHeight(sprite, data.h);

      return {
        ...data,
        sprite,
        active: true,
        index,
        baseY: data.y,
        phase: index * 1.35
      };
    });
  }

  createGoal() {
    const g = this.add.graphics().setDepth(9);
    g.fillStyle(CJR_DARK, 1);
    g.fillRoundedRect(GOAL_X - 220, GROUND_Y - 370, 440, 370, 24);
    g.fillStyle(CJR_BLUE, 1);
    g.fillRoundedRect(GOAL_X - 170, GROUND_Y - 300, 340, 300, 24);
    g.lineStyle(8, CJR_CYAN, 0.95);
    g.strokeRoundedRect(GOAL_X - 132, GROUND_Y - 250, 264, 250, 18);
    g.fillStyle(0xcdf7ff, 0.2);
    g.fillRoundedRect(GOAL_X - 124, GROUND_Y - 242, 248, 242, 18);

    g.fillStyle(CJR_DARK, 1);
    g.fillRoundedRect(GOAL_X - 260, GROUND_Y - 448, 520, 100, 22);
    g.lineStyle(4, CJR_LIGHT, 0.85);
    g.strokeRoundedRect(GOAL_X - 260, GROUND_Y - 448, 520, 100, 22);

    this.goalTitle = crispText(
      this.add.text(GOAL_X, GROUND_Y - 398, 'Sábado Junior', {
        fontFamily: 'Arial, sans-serif',
        fontSize: '54px',
        fontStyle: '900',
        color: '#ffffff',
        align: 'center'
      }).setDepth(10)
    ).setOrigin(0.5);

    this.goalStatus = crispText(
      this.add.text(GOAL_X, GROUND_Y - 34, 'entrada bloqueada', {
        fontFamily: 'Arial, sans-serif',
        fontSize: '24px',
        fontStyle: '800',
        color: '#d8f8ff',
        backgroundColor: 'rgba(0,24,48,0.72)',
        padding: { x: 13, y: 6 }
      }).setDepth(11)
    ).setOrigin(0.5);

    const cjrText = crispText(
      this.add.text(GOAL_X - 185, GROUND_Y - 320, 'CJR', {
        fontFamily: 'Arial, sans-serif',
        fontSize: '28px',
        fontStyle: '900',
        color: '#ffffff'
      }).setDepth(11)
    );
    cjrText.setOrigin(0.5);

    this.portalGlow = this.add.graphics().setDepth(8);
  }

  drawWorld() {
    const sky = this.add.graphics().setDepth(0);
    sky.fillStyle(SKY, 1);
    sky.fillRect(0, 0, LEVEL_WIDTH, GAME_HEIGHT);
    sky.fillStyle(0xd8f7ff, 0.62);
    sky.fillRect(0, 0, LEVEL_WIDTH, 230);

    this.drawClouds(sky);
    this.drawDistantCity(sky);
    this.drawGenericMidground(sky);
    this.drawGround(sky);
    this.drawFinalPersonalization(sky);
  }

  drawClouds(g) {
    g.fillStyle(0xffffff, 0.52);
    const cloudXs = [420, 1200, 2080, 3300, 4200, 5520, 6850, 7750, 8950, 10050, 11300, 12650, 13900, 15150, 16250];
    cloudXs.forEach((x, idx) => {
      const y = 130 + (idx % 3) * 38;
      g.fillEllipse(x, y, 135, 62);
      g.fillEllipse(x + 62, y + 10, 105, 46);
      g.fillEllipse(x - 70, y + 12, 95, 38);
    });
  }

  drawDistantCity(g) {
    for (let x = -100; x < LEVEL_WIDTH; x += 180) {
      const h = 120 + ((x * 13) % 85);
      g.fillStyle(0x4f9ec4, 0.2);
      g.fillRect(x, 520 - h, 120, h);
      g.fillStyle(0x4f9ec4, 0.13);
      g.fillRect(x + 132, 530 - h * 0.8, 92, h * 0.8);
    }
  }

  drawGenericMidground(g) {
    // Generic trees and neutral campus shapes. CJR-specific pieces only appear at the final zone.
    for (let x = 0; x < FINAL_ZONE_X - 100; x += 260) {
      const trunkX = x + 110 + ((x / 260) % 2) * 35;
      g.fillStyle(0x5d422b, 0.82);
      g.fillRoundedRect(trunkX, 560, 28, 145, 8);
      g.fillStyle(0x4d9b58, 0.92);
      g.fillCircle(trunkX + 10, 545, 82);
      g.fillStyle(0x2f7e4a, 0.96);
      g.fillCircle(trunkX - 48, 588, 62);
      g.fillStyle(0x63b56b, 0.8);
      g.fillCircle(trunkX + 72, 585, 58);
    }

    for (let x = 350; x < FINAL_ZONE_X - 800; x += 1300) {
      g.fillStyle(0x6eaec8, 0.28);
      g.fillRoundedRect(x, 435, 360, 180, 10);
      g.fillStyle(0x387aa7, 0.28);
      g.fillRoundedRect(x + 35, 475, 290, 120, 8);
      g.fillStyle(0xdaf7ff, 0.25);
      for (let i = 0; i < 6; i++) g.fillRect(x + 55 + i * 46, 493, 28, 32);
    }

    // Simple repeating floating ledges, kept generic.
    for (let x = 950; x < FINAL_ZONE_X - 600; x += 1500) {
      this.drawPlatform(g, x, 590, 250);
      this.drawPlatform(g, x + 650, 450, 270);
    }

    // Generic direction signs.
    for (let x = 780; x < FINAL_ZONE_X - 900; x += 1800) {
      this.drawSign(g, x, 632, ['caminho', 'evento', 'próximo']);
    }
  }

  drawFinalPersonalization(g) {
    // Last part of the level: now it becomes clearly CJR / Sábado Junior.
    g.fillStyle(CJR_BLUE, 0.16);
    g.fillRoundedRect(FINAL_ZONE_X, 220, LEVEL_WIDTH - FINAL_ZONE_X, 460, 28);

    for (let x = FINAL_ZONE_X + 220; x < GOAL_X - 420; x += 360) {
      g.fillStyle(CJR_DARK, 1);
      g.fillRoundedRect(x, 380, 94, 238, 10);
      g.fillStyle(CJR_BLUE, 1);
      g.fillRoundedRect(x + 12, 398, 70, 190, 8);
      g.fillStyle(CJR_CYAN, 0.95);
      g.fillCircle(x + 35, 445, 8);
      g.fillCircle(x + 57, 445, 8);
      g.fillCircle(x + 35, 467, 8);
      g.fillCircle(x + 57, 467, 8);
      g.fillStyle(0xffffff, 0.95);
      g.fillRect(x + 40, 505, 24, 78);
    }

    g.fillStyle(CJR_DARK, 1);
    g.fillRoundedRect(FINAL_ZONE_X + 780, 395, 560, 160, 18);
    g.fillStyle(0xffffff, 1);
    g.fillRect(FINAL_ZONE_X + 838, 438, 160, 14);
    g.fillStyle(CJR_CYAN, 1);
    g.fillRect(FINAL_ZONE_X + 838, 476, 270, 14);
    g.fillStyle(0xffffff, 1);
    g.fillRect(FINAL_ZONE_X + 838, 514, 215, 14);

    // Banners without excessive detail.
    for (let x = FINAL_ZONE_X + 80; x < GOAL_X + 80; x += 420) {
      g.lineStyle(6, CJR_DARK, 1);
      g.lineBetween(x, 340, x, 642);
      g.fillStyle(CJR_BLUE, 1);
      g.fillRoundedRect(x - 42, 365, 84, 190, 10);
      g.fillStyle(CJR_CYAN, 1);
      g.fillCircle(x - 14, 452, 7);
      g.fillCircle(x + 12, 452, 7);
      g.fillCircle(x - 14, 478, 7);
      g.fillCircle(x + 12, 478, 7);
    }
  }

  drawGround(g) {
    g.fillStyle(0x2f7d45, 1);
    g.fillRect(0, GROUND_Y - 42, LEVEL_WIDTH, 52);
    g.fillStyle(GRASS, 1);
    for (let x = 0; x < LEVEL_WIDTH; x += 72) {
      g.fillTriangle(x, GROUND_Y - 42, x + 18, GROUND_Y - 72, x + 38, GROUND_Y - 42);
    }

    g.fillStyle(GROUND, 1);
    g.fillRect(0, GROUND_Y, LEVEL_WIDTH, 98);
    g.fillStyle(0xd4c3ac, 1);
    g.fillRect(0, GROUND_Y + 84, LEVEL_WIDTH, 16);
    g.lineStyle(2, 0xc9b899, 0.45);
    for (let x = 0; x < LEVEL_WIDTH; x += 170) {
      g.lineBetween(x, GROUND_Y + 8, x + 130, GROUND_Y + 8);
      g.lineBetween(x + 30, GROUND_Y + 48, x + 180, GROUND_Y + 48);
      g.lineBetween(x, GROUND_Y, x + 28, GROUND_Y + 82);
    }
  }

  drawPlatform(g, x, y, w) {
    g.fillStyle(0x6a5747, 1);
    g.fillRoundedRect(x - w / 2, y + 8, w, 38, 10);
    g.fillStyle(0xd5c0a5, 1);
    g.fillRoundedRect(x - w / 2, y, w, 38, 10);
    g.fillStyle(0x579a4a, 1);
    g.fillRoundedRect(x - w / 2, y - 13, w, 18, 9);
  }

  drawSign(g, x, y, lines) {
    g.fillStyle(0x263a52, 1);
    g.fillRoundedRect(x - 8, y - 175, 16, 175, 8);
    lines.forEach((_, i) => {
      g.fillStyle(i % 2 ? 0x2a7bb2 : 0x256da3, 1);
      g.fillRoundedRect(x, y - 166 + i * 45, 180, 32, 8);
      g.fillTriangle(x + 170, y - 166 + i * 45, x + 220, y - 150 + i * 45, x + 170, y - 134 + i * 45);
    });
  }

  setSpriteHeight(sprite, height) {
    sprite.displayHeight = height;
    sprite.scaleX = Math.abs(sprite.scaleY) * (sprite.flipX ? -1 : 1);
  }

  requestJump() {
    if (this.player?.onGround && !this.isWon) {
      this.player.vy = -850;
      this.player.onGround = false;
      this.playerVisual.stop();
      this.setJumpTexture('jump_01');
    }
  }

  setJumpTexture(key) {
    if (this.playerVisual.texture.key !== key) {
      this.playerVisual.setTexture(key);
      this.setSpriteHeight(this.playerVisual, 286);
    }
  }

  update(time, delta) {
    if (Phaser.Input.Keyboard.JustDown(this.keys.R)) {
      this.scene.restart();
      return;
    }

    if (this.isWon) return;

    const dt = Math.min(delta / 1000, 0.033);
    const rightDown = this.cursors.right.isDown || this.keys.D.isDown;
    const jumpDown = this.cursors.up.isDown || this.keys.W.isDown || this.keys.SPACE.isDown;

    if (jumpDown && !this.jumpWasDown) this.requestJump();
    this.jumpWasDown = jumpDown;

    let vx = 430;
    if (rightDown) vx = 560;

    if (this.waitAtDoor) {
      vx = 0;
    }

    this.player.x = Phaser.Math.Clamp(this.player.x + vx * dt, START_X, GOAL_X + 80);
    this.player.facing = 1;

    this.player.vy += 1850 * dt;
    this.player.y += this.player.vy * dt;
    if (this.player.y >= GROUND_Y) {
      this.player.y = GROUND_Y;
      this.player.vy = 0;
      this.player.onGround = true;
    }

    this.updatePlayerVisual(vx);
    this.updateItems(time);
    this.checkGoal();
    this.updateCamera();
    this.updatePortalGlow(time);
  }

  updatePlayerVisual(vx) {
    this.playerVisual.x = this.player.x;
    this.playerVisual.y = this.player.y + 1;
    this.playerVisual.setFlipX(this.player.facing < 0);

    if (this.player.onGround) {
      if (!this.playerVisual.anims.isPlaying || this.playerVisual.anims.currentAnim?.key !== 'run') {
        this.playerVisual.play('run');
        this.setSpriteHeight(this.playerVisual, 270);
      }
      this.playerVisual.anims.timeScale = Math.abs(vx) > 500 ? 1.25 : 1;
    } else {
      this.playerVisual.stop();
      if (this.player.vy < -430) this.setJumpTexture('jump_02');
      else if (this.player.vy < -80) this.setJumpTexture('jump_03');
      else if (this.player.vy < 280) this.setJumpTexture('jump_04');
      else this.setJumpTexture('jump_05');
    }
  }

  updateItems(time) {
    const playerBounds = new Phaser.Geom.Rectangle(this.player.x - 46, this.player.y - 210, 92, 210);

    this.items.forEach((item) => {
      if (!item.active) return;

      if (item.floating) {
        item.sprite.y = item.baseY + Math.sin(time / 340 + item.phase) * 12;
      }

      let itemBounds;
      if (item.floating) {
        itemBounds = new Phaser.Geom.Rectangle(
          item.sprite.x - item.catchW / 2,
          item.sprite.y - item.catchH / 2,
          item.catchW,
          item.catchH
        );
      } else {
        itemBounds = new Phaser.Geom.Rectangle(
          item.sprite.x - item.catchW / 2,
          item.sprite.y - item.catchH,
          item.catchW,
          item.catchH
        );
      }

      if (Phaser.Geom.Intersects.RectangleToRectangle(playerBounds, itemBounds)) {
        this.collectItem(item);
      }
    });
  }

  collectItem(item) {
    item.active = false;
    this.collected += 1;
    this.hudText.setText(`${this.collected}/${this.totalItems} itens recolhidos`);

    const popX = item.sprite.x;
    const popY = item.floating ? item.sprite.y - 96 : item.sprite.y - 178;

    this.tweens.add({
      targets: item.sprite,
      y: item.sprite.y - 58,
      alpha: 0,
      scaleX: item.sprite.scaleX * 1.12,
      scaleY: item.sprite.scaleY * 1.12,
      duration: 280,
      ease: 'Sine.easeOut',
      onComplete: () => item.sprite.destroy()
    });

    const pop = crispText(
      this.add.text(popX, popY, `${item.label} foi pego!`, {
        fontFamily: 'Arial, sans-serif',
        fontSize: '27px',
        fontStyle: '800',
        color: '#ffffff',
        backgroundColor: 'rgba(0, 24, 48, 0.78)',
        padding: { x: 14, y: 8 }
      }).setDepth(90)
    ).setOrigin(0.5);

    this.tweens.add({
      targets: pop,
      y: pop.y - 65,
      alpha: 0,
      duration: 1150,
      ease: 'Sine.easeOut',
      onComplete: () => pop.destroy()
    });

    if (this.collected === this.totalItems) {
      this.goalStatus.setText('entrada liberada');
      this.goalStatus.setColor('#ffffff');
      this.showMessage('Todos os itens pegos! Agora entre no Sábado Junior.');
    } else {
      this.showMessage(`${item.label} foi pego!`);
    }
  }

  checkGoal() {
    if (this.player.x >= GOAL_X - 92) {
      if (this.collected === this.totalItems) {
        this.win();
      } else {
        this.fail();
      }
    }
  }

  updateCamera() {
    const targetScroll = Phaser.Math.Clamp(this.player.x - 380, 0, LEVEL_WIDTH - GAME_WIDTH);
    this.cameras.main.scrollX = Phaser.Math.Linear(this.cameras.main.scrollX, targetScroll, 0.12);
  }

  updatePortalGlow(time) {
    this.portalGlow.clear();
    const pulse = 0.2 + Math.sin(time / 250) * 0.08;
    this.portalGlow.fillStyle(CJR_CYAN, this.collected === this.totalItems ? 0.23 + pulse : 0.08);
    this.portalGlow.fillRoundedRect(GOAL_X - 118, GROUND_Y - 235, 236, 235, 16);
  }

  showMessage(message) {
    this.lastMessageAt = this.time.now;
    this.messageText.setText(message);
    this.messageText.setAlpha(0);
    this.messageText.y = 116;
    this.tweens.killTweensOf(this.messageText);
    this.tweens.add({ targets: this.messageText, alpha: 1, y: 104, duration: 180, ease: 'Sine.easeOut' });
    this.tweens.add({ targets: this.messageText, alpha: 0, delay: 1750, duration: 400, ease: 'Sine.easeOut' });
  }

  showEndOverlay({ title, subtitle, buttonLabel }) {
    this.isWon = true;
    this.playerVisual.stop();

    const centerX = GAME_WIDTH / 2;
    const centerY = GAME_HEIGHT / 2;
    let restarting = false;

    const restartOnce = () => {
      if (restarting) return;
      restarting = true;

      // Reinicia direto a corrida, sem passar pela tela inicial.
      this.tweens.killAll();
      this.input.keyboard.removeAllListeners('keydown-SPACE');
      this.input.keyboard.removeAllListeners('keydown-ENTER');
      this.cameras.main.fadeOut(160, 0, 24, 48);
      this.time.delayedCall(160, () => this.scene.restart());
    };

    const overlay = this.add.graphics().setScrollFactor(0).setDepth(3000);
    overlay.fillStyle(0x001830, 0.76);
    overlay.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
    overlay.fillStyle(CJR_BLUE, 1);
    overlay.fillRoundedRect(centerX - 520, centerY - 205, 1040, 410, 28);
    overlay.lineStyle(5, CJR_CYAN, 0.92);
    overlay.strokeRoundedRect(centerX - 520, centerY - 205, 1040, 410, 28);
    overlay.lineStyle(2, 0xffffff, 0.28);
    overlay.strokeRoundedRect(centerX - 496, centerY - 181, 992, 362, 22);

    crispText(
      this.add.text(centerX, centerY - 104, title, {
        fontFamily: 'Arial, sans-serif',
        fontSize: '44px',
        fontStyle: '900',
        color: '#ffffff',
        align: 'center',
        wordWrap: { width: 900, useAdvancedWrap: true }
      }).setScrollFactor(0).setDepth(3001)
    ).setOrigin(0.5);

    crispText(
      this.add.text(centerX, centerY + 18, subtitle, {
        fontFamily: 'Arial, sans-serif',
        fontSize: '28px',
        fontStyle: '800',
        color: '#d8f8ff',
        align: 'center',
        wordWrap: { width: 860, useAdvancedWrap: true }
      }).setScrollFactor(0).setDepth(3001)
    ).setOrigin(0.5);

    // Botão final separado em objetos fixos na câmera. Evita bug de clique em
    // container quando a câmera está longe no fim do mapa.
    const buttonW = 500;
    const buttonH = 78;
    const buttonY = centerY + 136;
    const buttonGfx = this.add.graphics().setScrollFactor(0).setDepth(3002);

    const drawEndButton = (hover = false) => {
      buttonGfx.clear();
      buttonGfx.lineStyle(4, hover ? CJR_CYAN : 0xffffff, 0.95);
      buttonGfx.fillStyle(hover ? 0x064a9b : CJR_BLUE, 0.98);
      buttonGfx.fillRoundedRect(centerX - buttonW / 2, buttonY - buttonH / 2, buttonW, buttonH, 18);
      buttonGfx.fillStyle(CJR_CYAN, hover ? 0.95 : 0.82);
      buttonGfx.fillTriangle(centerX - buttonW / 2 + 42, buttonY - 15, centerX - buttonW / 2 + 42, buttonY + 15, centerX - buttonW / 2 + 68, buttonY);
    };
    drawEndButton(false);

    const buttonText = crispText(
      this.add.text(centerX + 24, buttonY, buttonLabel, {
        fontFamily: 'Arial, sans-serif',
        fontSize: '32px',
        fontStyle: '800',
        color: '#ffffff'
      }).setScrollFactor(0).setDepth(3003)
    ).setOrigin(0.5);

    const buttonHit = this.add.zone(centerX, buttonY, buttonW, buttonH)
      .setScrollFactor(0)
      .setDepth(3004)
      .setInteractive({ useHandCursor: true });

    buttonHit.on('pointerover', () => {
      drawEndButton(true);
      this.tweens.add({ targets: [buttonText, buttonHit], scale: 1.025, duration: 120, ease: 'Sine.easeOut' });
    });
    buttonHit.on('pointerout', () => {
      drawEndButton(false);
      this.tweens.add({ targets: [buttonText, buttonHit], scale: 1, duration: 120, ease: 'Sine.easeOut' });
    });
    buttonHit.on('pointerdown', restartOnce);

    this.input.keyboard.once('keydown-SPACE', restartOnce);
    this.input.keyboard.once('keydown-ENTER', restartOnce);
  }

  fail() {
    this.setJumpTexture('jump_05');
    this.cameras.main.shake(150, 0.0016);
    const missing = this.totalItems - this.collected;

    this.showEndOverlay({
      title: 'Poxa, você não conseguiu reunir todos os itens pro Sab Jr.',
      subtitle: `Faltou ${missing} item(ns). Agora é tentar de novo desde o começo.`,
      buttonLabel: 'jogar novamente',
      onRestart: () => this.scene.start('GameScene')
    });
  }

  win() {
    this.setJumpTexture('jump_06');
    this.cameras.main.shake(180, 0.0025);

    this.showEndOverlay({
      title: 'Você chegou no Sábado Junior!',
      subtitle: '5/5 itens recolhidos',
      buttonLabel: 'jogar novamente',
      onRestart: () => this.scene.start('GameScene')
    });
  }

}

const config = {
  type: Phaser.AUTO,
  parent: 'game',
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  backgroundColor: '#001830',
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: GAME_WIDTH,
    height: GAME_HEIGHT
  },
  render: {
    antialias: true,
    antialiasGL: true,
    pixelArt: false,
    roundPixels: false,
    powerPreference: 'high-performance'
  },
  fps: {
    target: 60,
    forceSetTimeOut: true
  },
  scene: [BootScene, MenuScene, GameScene]
};

new Phaser.Game(config);
