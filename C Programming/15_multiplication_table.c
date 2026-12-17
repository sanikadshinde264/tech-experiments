#include<stdio.h> 
void main() 
{ 
int i,n,t;
printf("enter no:");
scanf("%d",&n);
printf("table of %d:",n);
for(i=1;i<=10;i++)
{
	t=n*i;
	printf("\n %d*%d=%d",n,i,t);
}
}
