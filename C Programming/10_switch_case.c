#include<stdio.h>
void main()
{
	int c;
	printf("enter choice:");
	scanf("%d",&c);
	switch(c)
	{
		case 1:
			printf("one");
			break;
			
		case 2:
			printf("two");
			break;
			
		case 3:
			printf("three");
			break;
			
		case 4:
			printf("four");
			break;
			
		case 5:
			printf("five");
			break;
			
		default:
			printf("invalid choice..!!");
	}
}
