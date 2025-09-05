import { Component, inject, input, linkedSignal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PaginationService } from './pagination.service';
import { ViewportScroller } from '@angular/common';

@Component({
  selector: 'app-pagination',
  imports: [RouterLink],
  templateUrl: './pagination.component.html',
})
export class PaginationComponent {

  currentPage = input<number>(1);
  activePage  = linkedSignal(this.currentPage);
  viewPortScroller = inject(ViewportScroller)

  paginationService = inject(PaginationService);

  changePage(page: number) { 
    this.activePage.set(this.activePage() - page);
    this.viewPortScroller.scrollToPosition([0, 0]);
    this.paginationService.page.set(this.activePage())
  }
}
