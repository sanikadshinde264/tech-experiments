#include<stdio.h>
int main()
{
   int n[5],i;
   printf("enter 5 numbers:");
   for(i=0;i<5;i++)
   {
      scanf("%d",&n[i]);
   }
   for(i=0;i<5;i++)
   {
      if(n[i]%2==0)
      {
          printf("\n %d is even number",n[i]);
      }
      else
      {
          printf("\n %d is odd number",n[i]);
      }
   }

}
