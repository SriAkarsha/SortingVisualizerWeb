let array = [];

function generateArray() {
    const size = parseInt(document.getElementById('arraySize').value);
    const elements = document.getElementById('arrayElements').value.split(',').map(Number);

    if (elements.length !== size) {
        alert("Array size and number of elements don't match!");
        return;
    }

    array = elements;
    displayArray(array);
}

function displayArray(arr, highlighted = []) {
    const container = document.getElementById('arrayContainer');
    container.innerHTML = '';
    for (let i = 0; i < arr.length; i++) {
        const bar = document.createElement('div');
        bar.className = 'array-bar';
        bar.style.height = arr[i] * 5 + 'px';
        bar.style.width = (600 / arr.length - 4) + 'px';
        bar.innerText = arr[i];
        if (highlighted.includes(i)) {
            bar.style.backgroundColor = '#ff7f50'; // highlight color
        }
        container.appendChild(bar);
    }
}

// Delay function for animation
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Bubble Sort
async function bubbleSort() {
    for(let i=0;i<array.length-1;i++){
        for(let j=0;j<array.length-i-1;j++){
            displayArray(array, [j, j+1]);
            await sleep(300);
            if(array[j] > array[j+1]){
                [array[j], array[j+1]] = [array[j+1], array[j]];
                displayArray(array, [j, j+1]);
                await sleep(300);
            }
        }
    }
    displayArray(array);
}

// Selection Sort
async function selectionSort() {
    for(let i=0;i<array.length;i++){
        let min = i;
        for(let j=i+1;j<array.length;j++){
            displayArray(array, [i, j]);
            await sleep(300);
            if(array[j]<array[min]) min=j;
        }
        if(min!==i){
            [array[i], array[min]] = [array[min], array[i]];
            displayArray(array, [i, min]);
            await sleep(300);
        }
    }
    displayArray(array);
}

// Insertion Sort
async function insertionSort() {
    for(let i=1;i<array.length;i++){
        let key=array[i];
        let j=i-1;
        while(j>=0 && array[j]>key){
            array[j+1]=array[j];
            displayArray(array, [j, j+1]);
            await sleep(300);
            j--;
        }
        array[j+1]=key;
        displayArray(array, [j+1]);
        await sleep(300);
    }
    displayArray(array);
}

// Merge Sort
async function mergeSortWrapper(){
    await mergeSort(array,0,array.length-1);
    displayArray(array);
}

async function mergeSort(arr,l,r){
    if(l>=r) return;
    const m=Math.floor((l+r)/2);
    await mergeSort(arr,l,m);
    await mergeSort(arr,m+1,r);
    await merge(arr,l,m,r);
}

async function merge(arr,l,m,r){
    const left=arr.slice(l,m+1);
    const right=arr.slice(m+1,r+1);
    let i=0,j=0,k=l;
    while(i<left.length && j<right.length){
        displayArray(arr,[k]);
        await sleep(300);
        if(left[i]<=right[j]){
            arr[k]=left[i];
            i++;
        } else {
            arr[k]=right[j];
            j++;
        }
        k++;
    }
    while(i<left.length){arr[k]=left[i];i++;k++; displayArray(arr,[k-1]); await sleep(300);}
    while(j<right.length){arr[k]=right[j];j++;k++; displayArray(arr,[k-1]); await sleep(300);}
}

// Quick Sort
async function quickSortWrapper(){
    await quickSort(array,0,array.length-1);
    displayArray(array);
}

async function quickSort(arr,low,high){
    if(low<high){
        let pi = await partition(arr,low,high);
        await quickSort(arr,low,pi-1);
        await quickSort(arr,pi+1,high);
    }
}

async function partition(arr,low,high){
    let pivot=arr[high];
    let i=low-1;
    for(let j=low;j<high;j++){
        displayArray(arr,[j,high]);
        await sleep(300);
        if(arr[j]<pivot){
            i++;
            [arr[i],arr[j]]=[arr[j],arr[i]];
            displayArray(arr,[i,j]);
            await sleep(300);
        }
    }
    [arr[i+1],arr[high]]=[arr[high],arr[i+1]];
    displayArray(arr,[i+1,high]);
    await sleep(300);
    return i+1;
}
