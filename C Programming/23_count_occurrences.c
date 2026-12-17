#include<stdio.h>
int main()
{
   int n[5],i,num,flag=0,s=0;
   printf("enter 5 numbers:");
   for(i=0;i<5;i++)
   {
      scanf("%d",&n[i]);
   }
   printf("\n enter a number:");
   scanf("%d",&num);
   for(i=0;i<5;i++)
   {
      if(n[i]==num)
      {
          s=s+1;
          flag=1;
      }
   }
   if(flag==1)
   {
       printf("%d number found in %d times",num,s);
   }
   else
   {
        printf("number not found");
   }

}
