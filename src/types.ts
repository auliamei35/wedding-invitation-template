/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Wish {
  id: string;
  name: string;
  attendance: "hadir" | "tidak_hadir" | "ragu";
  guestsCount: number;
  message: string;
  timestamp: string; // ISO string or humand-readable string
}

export interface Milestone {
  id: string;
  title: string;
  date: string;
  caption: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  caption: string;
  aspect: "portrait" | "landscape" | "square";
}
