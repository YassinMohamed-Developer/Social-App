import { Component } from '@angular/core';
import { SideLeft } from './components/side-left/side-left';
import { SideRight } from './components/side-right/side-right';
import { Posts } from './components/posts/posts';

@Component({
  selector: 'app-timeline',
  imports: [SideLeft, SideRight, Posts],
  templateUrl: './timeline.html',
  styleUrl: './timeline.css',
})
export class Timeline {}
