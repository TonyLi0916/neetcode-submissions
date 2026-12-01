/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {ListNode}
     */
    reverseList(head) {
        let arr = [];

        let curr = head;
        while (curr) {
            arr.push(curr.val);
            curr = curr.next;
        }
        

        curr = head;
        while (curr) {
            curr.val = arr.pop();
            curr = curr.next;

        }
    return head;
    }
}
