import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Apiservice } from '../apiservice';

@Component({
  selector: 'app-singleviewlist',
  imports: [CommonModule],
  templateUrl: './singleviewlist.html',
  styleUrl: './singleviewlist.css',
})
export class Singleviewlist {

  singleproduct: any;
  constructor(private route: ActivatedRoute, private apiservice: Apiservice, private cdr: ChangeDetectorRef
  ) { }
  ngOnInit() {
    const
      productid = this.route.snapshot.paramMap.get('titleid');
    if (productid) {
      this.apiservice.getsingleProducts(productid).subscribe((data) => {
        this.singleproduct = data;
        this.cdr.detectChanges();
      });

    }
  }
}
