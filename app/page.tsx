'use client';

import { useEffect, useState } from 'react';

export default function ClientPage() {
    const [text, setText] = useState('');
    const [element, setElement] = useState<string>('');

    useEffect(() => {     // Files in the public folder are accessible from the root URL "/"
        fetch('/accets.txt').then((response) => response.text()).then((data) => setText(data));
    }, []);

    useEffect(() => {
        const element: HTMLElement | null = window.document.getElementById("text")
        if(!element) return null;

        const clone = element.cloneNode(true)  as HTMLElement;

        clone.style.float = 'none';
        clone.style.position = 'absolute';
        clone.style.visibility = 'hidden';
        clone.style.left = '-9999px';

        // Ensure the clone preserves layout rules but allows layout calculations
        clone.style.height = getComputedStyle(element).height;
        clone.style.width = getComputedStyle(element).width;
        clone.style.maxHeight = getComputedStyle(element).maxHeight;
        clone.style.maxWidth = getComputedStyle(element).maxWidth;

        element.parentNode?.appendChild(clone);

        const fullText = element.textContent;
        let low = 0;
        let high = fullText.length;
        let pivot = 0;
        let splitIndex = fullText.length;

        // 2. Use binary search to find where the overflow starts
        while (low <= high) {
            pivot = Math.floor((low + high) / 2);
            clone.textContent = fullText.slice(0, pivot);

            // Check if the partial text overflows the element's bounds
            const isOverflowing = clone.scrollHeight > clone.clientHeight || clone.scrollWidth > clone.clientWidth;

            if (isOverflowing) {
                splitIndex = pivot; // Remember the earliest index that triggers overflow
                high = pivot - 1;   // Look left
            } else {
                low = pivot + 1;    // Look right
            }
        }

        const visibleText = fullText.slice(0, splitIndex).trim();
        const lastWord = visibleText.split(" ").slice(-1).join(" ");

        setElement(lastWord)

        // 3. Clean up the clone and return the split strings
        clone.remove();

    }, [text]);

    console.log("element>>>>>>>", element)

    return (
        <div className="flex justify-center items-center w-3xl">
            <div id="text" className="bg-white text-black p-4 border-2 rounded-lg m-auto h-[200px] w-[300px]">
                <p className="m-auto">
                    {text || 'Loading text file...'}
                </p>
            </div>
        </div>
    );
}

