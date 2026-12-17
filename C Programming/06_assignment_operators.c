#include<stdio.h>
void main()
{
	int n1,n2;
	
	printf("enter first number:");
	scanf("%d",&n1);
	printf("\n enter second number:");
	scanf("%d",&n2);

	//assignment operator
	printf("\n addition is:%d",n1+=n2);
	printf("\n subraction is:%d",n1-=n2);
	printf("\n multiplication is:%d",n1*=n2);
	printf("\n division  is:%d",n1/=n2);
	printf("\n modulas is:%d",n1%=n2);
}
