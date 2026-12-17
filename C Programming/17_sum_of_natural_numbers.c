#include<stdio.h>
void main() 
{
   int num,i,sum=0;
   printf("Enter the number:");
   scanf("%d",&num);
   for(i=1;i<=num;i++)
   {
   	sum+=i;
   }
   printf("sum is:%d",sum);
}
