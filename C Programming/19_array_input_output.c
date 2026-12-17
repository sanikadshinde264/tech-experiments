#include<stdio.h>
int main()
{
   int n[5],i;
   printf("enter 5 numbers:");
   for(i=0;i<5;i++)
   {
      scanf("%d",&n[i]);
   }
   printf("array elements are:");
   for(i=0;i<5;i++)
   {
      printf("%d\t",n[i]);
   }
}
