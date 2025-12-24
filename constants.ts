
export const COLORS = {
  GOLD: '#FFD700',
  RED: '#D42426',
  DARK_GREEN: '#0A2F1F',
  LIGHT_GREEN: '#2E8B57',
  WHITE: '#FFFFFF',
};

export const PARTICLE_COUNT = window.innerWidth < 768 ? 5000 : 12000;
export const PHOTO_COUNT = 10;
export const GESTURE_SENSITIVITY = 0.05;

/** 
 * --- 自动化替换指南 ---
 * 
 * 只要你在本地 images/ 文件夹中放入对应名称的文件，
 * 下面的代码就会自动加载它们。
 */

// 1. Logo 路径 (请确保文件名为 logo.png)
export const LOGO_URL = './images/logo.png'; 

// 2. 背景音乐路径 (请确保文件名为 bgm.mp3)
export const MUSIC_URL = './music/bgm.mp3';

// 3. 10张照片路径 (请确保文件名为 photo_01.jpg 到 photo_10.jpg)
export const PHOTO_URLS = [
  './images/photo_01.jpg',
  './images/photo_02.jpg',
  './images/photo_03.jpg',
  './images/photo_04.jpg',
  './images/photo_05.jpg',
  './images/photo_06.jpg',
  './images/photo_07.jpg',
  './images/photo_08.jpg',
  './images/photo_09.jpg',
  './images/photo_10.jpg',
];
