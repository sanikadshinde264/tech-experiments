#include<stdio.h>
void main()
{
	int a,b,c;
	
	printf("enter a:");
	scanf("%d",&a);
	printf("\n enter b:");
	scanf("%d",&b);
	printf("\n enter c:");
	scanf("%d",&c);
	
	//logical operator
	if(a>b&&a>c)
	{
		printf("\n %d is greater",a);
	}
	else if(b>a&&b>c)
	{
		printf("\n %d is greater",b);
	}
	else
	{
		printf("\n %d is greater",c);
	}
}
