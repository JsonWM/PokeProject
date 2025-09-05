import { computed, inject, Injectable, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PaginationService {

    activeRoute = inject(ActivatedRoute);

    currentPage = toSignal(this.activeRoute.queryParamMap.pipe
        (
            map(params => params.get("page") ? +params.get("page")! : 1),
        ), { initialValue: 1 })

    page = signal<number>(1);
    
    
}