import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';

@Component({
  imports: [CommonModule],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  images: string[] = [
    "1.jpg",
    "2.jpg",
    "3.jpg",
    "4.jpg",
    "5.jpg",
    "6.jpg",
    "7.jpg",
    "8.jpg",
    "9.jpg",
  ]

  isActive = false;

  currentImgIndex: number = 0;
  
  popupImgEle!: HTMLImageElement;

  openPopup(popupEle: HTMLElement, popupImg: HTMLImageElement, currentImg: HTMLImageElement){
    popupEle.classList.add("active");

    this.currentImgIndex = Number(currentImg.getAttribute("data-index"));
    this.popupImgEle = popupImg
    setTimeout(function(){
        popupEle.classList.add("show");
    }, 0)

    this.updateImg(currentImg.src);
  }

  closePopup(popupEle: HTMLElement){
    popupEle.classList.remove("show");
    setTimeout(function(){
        popupEle.classList.remove("active");
    }, 500)
  }

  stop(e: Event) {
    e.stopPropagation();
  } 

  updateImg(src: string){
    this.popupImgEle.src = src;
  }

  nextImg(){
    let newImgSrc = this.images[this.currentImgIndex < this.images.length - 1 ? ++this.currentImgIndex : this.currentImgIndex = 0];
    this.popupImgEle.setAttribute("src", `assets/ex4_images/${newImgSrc}`);
  }

  prevImg(){
        let newImgSrc = this.images[this.currentImgIndex > 0 ? --this.currentImgIndex : this.currentImgIndex = this.images.length - 1];
        this.popupImgEle.setAttribute("src", `assets/ex4_images/${newImgSrc}`);
  }

  changeImg(index: number){
    this.currentImgIndex = index;
    let newSrc = this.images[this.currentImgIndex];
    this.updateImg(`assets/ex4_images/${newSrc}`);
  }
}
