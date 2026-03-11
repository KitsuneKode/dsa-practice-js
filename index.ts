function checkPal(s: string): boolean {
	const strD = s.toLowerCase();
	let i = 0;
	let j = strD.length - 1;

	console.log(strD.length);
	if (strD.length <= 1) {
		return true;
	}

	while (j > i) {
		console.log("char at i", strD.charAt(i));
		console.log("char at j", strD.charAt(j));

		if (strD.charAt(i) !== strD.charAt(j)) {
			return false;
		}
		i++;
		j--;
	}
	return true;
}
//Palindrome check
// console.log(checkPal("Aba"));

function checkPalLongString(s: string): boolean {
	const strD = s
		.toLowerCase()
		.trim()
		.replace(/[^a-z0-9]/g, "");
	let i = 0;
	let j = strD.length - 1;

	console.log(strD.length);
	if (strD.length <= 1) {
		return true;
	}

	while (j > i) {
		console.log("char at i", strD.charAt(i));
		console.log("char at j", strD.charAt(j));

		if (strD.charAt(i) !== strD.charAt(j)) {
			return false;
		}
		i++;
		j--;
	}
	return true;
}

//Palindrome check with long string and special characters

// console.log(checkPalLongString("A man, a plan, a canal: Panama"));

// function sortColors(nums: number[]): number[] {
// 	const freqMap = new Map<number, number>();
// 	const newNums: number[] = [];
// 	nums.map((n) => freqMap.set(n, (freqMap.get(n) ?? 0) + 1));
//
// 	freqMap.forEach((v, k) => newNums.push(...Array(v).fill(k)));
// 	console.log(newNums);
// 	return newNums;
// }

//Sort colors using frequency map
// sortColors([2, 0, 1]);

function sortColors(nums: number[]) {
	let low = 0;
	let mid = 0;
	let high = nums.length - 1;
	// if (nums.length <= 3) {
	// 	for (let m = 0; m < nums.length; m++) {
	// 		if (nums[m] === 0) {
	// 			nums[i] = 0;
	// 		} else if (nums[m] === 1) {
	// 			nums[j] = 1;
	// 		} else if (nums[m] === 2) {
	// 			nums[k] = 2;
	// 		}
	// 		return nums;
	// 	}
	// }

	while (mid <= high) {
		if (nums[mid] === 0) {
			console.log("herer");

			[nums[low], nums[mid]] = [nums[mid], nums[low]];
			low++;
			mid++;
		} else if (nums[mid] === 2) {
			console.log("there");
			[nums[mid], nums[high]] = [nums[high], nums[mid]];
			high--;
		} else if (nums[mid] === 1) {
			console.log("nowhere");
			mid++;
		}
	}
}
const arr = [2, 0, 1];
sortColors(arr);
console.log(arr);
