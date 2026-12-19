import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArrowRight } from 'lucide';
import { PROJECTS } from '../../core/data';
import { Avatars } from '../../shared/avatars';
import { Icon } from '../../shared/icon';
import { LoopVideo } from '../../shared/loop-video';
import { ProjectCover } from '../../shared/project-cover';

@Component({
  selector: 'app-hero',
  imports: [RouterLink, Icon, LoopVideo, ProjectCover, Avatars],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  protected readonly ArrowRight = ArrowRight;
  protected readonly project = PROJECTS.find((p) => p.id === 'cafe-altura') ?? PROJECTS[0];
}
