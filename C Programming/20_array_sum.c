#include<stdio.h>
int main()
{
   int n[5],i,sum=0;
   printf("enter 5 numbers:");
   for(i=0;i<5;i++)
   {
      scanf("%d",&n[i]);
   }
   for(i=0;i<5;i++)
   {
      sum=sum+n[i];
      //scanf("%d",&sum);
   }
   printf("sum is:%d",sum);
}
